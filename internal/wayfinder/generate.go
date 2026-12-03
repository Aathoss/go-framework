package wayfinder

import (
	"bytes"
	"errors"
	"fmt"
	"io/fs"
	"os"
	"path"
	"path/filepath"
	"runtime"
	"slices"
	"strconv"
	"strings"
	"sync"
)

// Options configures a run of [Generate].
type Options struct {
	// Base is the directory that receives the wayfinder, actions, and routes
	// directories, such as resources/js.
	Base string
	// SkipActions and SkipRoutes leave out the actions or routes directory.
	SkipActions bool
	SkipRoutes  bool
	// WithForm adds the .form variants for HTML forms.
	WithForm bool
}

// Generate writes the helper, actions, and routes TypeScript for routes under
// options.Base, rewriting only changed files and deleting stale ones.
func Generate(routes []Route, options Options) (err error) {
	if err := os.MkdirAll(options.Base, 0o755); err != nil {
		return err
	}
	root, err := os.OpenRoot(options.Base)
	if err != nil {
		return err
	}
	defer func() { err = errors.Join(err, root.Close()) }()

	g := &generator{options: options, root: root}
	if err := g.writeHelper(); err != nil {
		return err
	}
	if !options.SkipActions {
		if err := g.generateActions(routes); err != nil {
			return err
		}
	}
	if !options.SkipRoutes {
		return g.generateRoutes(routes)
	}

	return nil
}

type generator struct {
	options Options
	// root is Base. Every path the generator writes is relative to it.
	root *os.Root
	// dir is the directory under Base being generated, actions or routes.
	dir string

	content map[string]*chunks
	// paths keeps the files in the order they were first written to.
	paths   []string
	imports map[string]*importList
}

// chunks are the pieces of one file, joined by newlines when it is written.
// Like PHP Wayfinder, a file never gets the same piece twice.
type chunks struct {
	pieces []string
	seen   map[string]bool
}

type importList struct {
	from  []string
	names map[string][]string
}

func (g *generator) writeHelper() error {
	return writeIfChanged(g.root, "wayfinder/index.ts", []byte(Helper))
}

func (g *generator) generateActions(routes []Route) error {
	g.dir = "actions"
	keys, groups := groupBy(routes, func(r Route) string { return r.Namespace }, func(r Route) bool { return r.Namespace != "" })

	tree := undot(keys, groups)
	for _, key := range tree.keys {
		g.writeBarrels(tree.children[key], key)
	}
	for _, namespace := range keys {
		g.writeControllerFile(groups[namespace], namespace)
	}

	return g.flush()
}

func (g *generator) generateRoutes(routes []Route) error {
	g.dir = "routes"
	keys, groups := groupBy(routes, func(r Route) string { return r.Name }, func(r Route) bool { return r.Name != "" })

	for _, name := range keys {
		g.writeNamedFile(groups[name], name)
	}
	tree := undot(keys, groups)
	for _, key := range tree.keys {
		g.writeBarrels(tree.children[key], key)
	}

	return g.flush()
}

func (g *generator) append(path, piece string) {
	file := g.file(path)
	if file.seen[piece] {
		return
	}

	file.seen[piece] = true
	file.pieces = append(file.pieces, piece)
}

// prepend always adds piece, even twice, as PHP's array_unshift does.
func (g *generator) prepend(path, piece string) {
	file := g.file(path)
	file.seen[piece] = true
	file.pieces = slices.Insert(file.pieces, 0, piece)
}

func (g *generator) file(path string) *chunks {
	if g.content == nil {
		g.content = map[string]*chunks{}
	}
	file, ok := g.content[path]
	if !ok {
		file = &chunks{seen: map[string]bool{}}
		g.content[path] = file
		g.paths = append(g.paths, path)
	}

	return file
}

func (g *generator) writeControllerFile(routes []Route, namespace string) {
	path := joinPaths(g.dir, strings.Split(namespace, ".")...) + ".ts"
	g.addImports(routes, path, namespace)

	actions, byAction := groupBy(routes, func(r Route) string { return r.Action }, nil)
	for _, action := range actions {
		if group := byAction[action]; len(group) == 1 {
			g.append(path, g.methodExport(group[0], group[0].Method, !group[0].Invokable))
		} else {
			g.append(path, g.multiMethodExport(group))
		}
	}

	var invokable, methods []Route
	for _, route := range routes {
		if route.Invokable {
			invokable = append(invokable, route)
		} else {
			methods = append(methods, route)
		}
	}

	var props string
	if len(invokable) > 0 {
		export := invokable[0].Method
		var lines []string
		for _, route := range methods {
			lines = append(lines, export+"."+route.Method+" = "+route.Method)
		}
		props = strings.Join(unique(lines), "\n")
		g.append(path, props+"\n\nexport default "+export)

		return
	}

	export := namespace[strings.LastIndexByte(namespace, '.')+1:]
	var exported []string
	for _, route := range methods {
		exported = append(exported, route.Method)
	}
	for _, route := range methods {
		if route.OriginalMethod != route.Method {
			exported = append(exported, QuoteIfNeeded(route.OriginalMethod)+": "+route.Method)
		}
	}
	props = "const " + export + " = { " + strings.Join(unique(exported), ", ") + " }"
	g.append(path, props+"\n\nexport default "+export)
}

func (g *generator) writeNamedFile(routes []Route, name string) {
	parts := strings.Split(name, ".")
	parts[len(parts)-1] = "index"
	path := joinPaths(g.dir, parts...) + ".ts"
	g.addImports(routes, path, name)

	for _, route := range routes {
		g.append(path, g.methodExport(route, route.NamedMethod, true))
	}
}

func (g *generator) methodExport(route Route, method string, export bool) string {
	v := view{
		controller: route.Controller,
		see:        route.See,
		method:     method,
		invokable:  route.Invokable,
		export:     export,
		path:       route.Path,
		line:       route.Line,
		params:     route.Parameters,
		verbs:      route.Verbs,
		uri:        route.quotedURI(),
		withForm:   g.options.WithForm,
		names:      namesFor(method),
	}
	var w strings.Builder
	v.render(&w)

	return w.String()
}

// multiMethodExport writes the routes that share an action as a dictionary
// keyed by URI, prefixing the verbs of the URIs that repeat.
func (g *generator) multiMethodExport(routes []Route) string {
	first := routes[0]
	uris := map[string]int{}
	for _, route := range routes {
		uris[route.quotedURI()]++
	}

	var w strings.Builder
	var entries []string
	for _, route := range routes {
		key := route.quotedURI()
		if uris[key] > 1 {
			key = route.verbPrefixedURI()
		}
		temp := route.Method + xxh128(key)
		entries = append(entries, "    "+key+": "+temp+",\n")

		v := view{
			controller: first.Controller,
			see:        first.See,
			method:     temp,
			docMethod:  route.Method,
			invokable:  first.Invokable,
			path:       first.Path,
			line:       first.Line,
			params:     route.Parameters,
			verbs:      route.Verbs,
			uri:        route.quotedURI(),
			withForm:   g.options.WithForm,
			names:      namesFor(first.Method),
		}
		w.WriteString("    ")
		v.render(&w)
	}

	m := first.Method
	handler := first.Controller + "::" + first.OriginalMethod
	if first.See != "" {
		handler = first.See
	}
	w.WriteString("\n/**\n* Multiple routes resolve to " + handler + ", so this export is a\n" +
		"* dictionary keyed by URI rather than a callable, with the verbs prefixed where two routes share a URI.\n" +
		"* Call a specific route with `" + m + "['<key>'](...)`, or import the route by name from your\n" +
		"* generated `routes/` directory.\n*/\n" + when(!first.Invokable, "export ") + "const " + m + " = {\n")
	for _, entry := range entries {
		w.WriteString(entry)
	}
	w.WriteString("}\n\n")

	return w.String()
}

func (g *generator) addImports(routes []Route, path, namespace string) {
	names := []string{"queryParams", "type RouteQueryOptions", "type RouteDefinition"}
	if g.options.WithForm {
		names = append(names, "type RouteFormDefinition")
	}
	if slices.ContainsFunc(routes, func(r Route) bool { return len(r.Parameters) > 0 }) {
		names = append(names, "applyUrlDefaults")
	}
	if slices.ContainsFunc(routes, Route.hasOptional) {
		names = append(names, "validateParameters")
	}

	from := "." + strings.Repeat("/..", strings.Count(namespace, ".")+1) + "/wayfinder"
	if g.imports == nil {
		g.imports = map[string]*importList{}
	}
	list, ok := g.imports[path]
	if !ok {
		list = &importList{names: map[string][]string{}}
		g.imports[path] = list
	}
	if _, ok := list.names[from]; !ok {
		list.from = append(list.from, from)
	}
	list.names[from] = append(list.names[from], names...)
}

// barrelChild is how a barrel file refers to one of its children.
type barrelChild struct {
	key        string
	safeMethod string
	safe       string
	grandkids  bool
}

// writeBarrels writes the index.ts that gathers a namespace's children into
// one default export, then does the same for each child.
func (g *generator) writeBarrels(n *node, parent string) {
	if n.isList() {
		return
	}

	indexPath := joinPaths(g.dir, parent, "index.ts")
	existing := g.content[indexPath]

	children := make([]barrelChild, 0, len(n.keys))
	for _, key := range n.keys {
		child := barrelChild{key: key, safeMethod: SafeMethod(key, "Method"), grandkids: !n.children[key].isList()}
		child.safe = child.safeMethod
		if child.grandkids && existing != nil {
			for _, piece := range existing.pieces {
				if strings.Contains(piece, "const "+child.safeMethod+" =") {
					child.safe += upperFirst(xxh128(child.safe)[:6])
				}
			}
		}
		children = append(children, child)
	}

	var imports []string
	for _, child := range children {
		importable := child.grandkids || existing == nil && child.key != "index"
		if !importable {
			continue
		}
		from := "./" + child.key
		if child.key == "index" {
			from = "./index/index"
		}
		imports = append(imports, "import "+child.safe+" from '"+from+"'")
	}
	if len(imports) > 0 {
		g.prepend(indexPath, strings.Join(imports, "\n"))
	}

	entries := make([]string, 0, len(children))
	var vars []string
	for _, child := range children {
		key := child.key
		if strings.Contains(key, "-") {
			key = camel(key)
		}
		entries = append(entries, "    "+key+": Object.assign("+child.safeMethod+", "+child.safe+")")
		vars = append(vars, child.safeMethod, child.safe)
	}

	export := SafeMethod(parent[strings.LastIndexByte(parent, '/')+1:], "Method")
	if slices.Contains(vars, export) {
		base := export + "Namespace"
		export = SafeMethod(base, "Method")
		for suffix := 2; slices.Contains(vars, export); suffix++ {
			export = SafeMethod(base+strconv.Itoa(suffix), "Method")
		}
	}

	g.append(indexPath, "\n\nconst "+export+" = {\n"+strings.Join(entries, ", \n")+",\n}\n\nexport default "+export)

	for _, key := range n.keys {
		g.writeBarrels(n.children[key], joinPaths(parent, undotKey(key)))
	}
}

// flush writes the collected files, then deletes the other files under the
// directory being generated.
func (g *generator) flush() (err error) {
	// A root of its own follows a symlinked directory, as PHP Wayfinder does.
	if err := os.MkdirAll(filepath.Join(g.options.Base, g.dir), 0o755); err != nil {
		return err
	}
	dir, err := os.OpenRoot(filepath.Join(g.options.Base, g.dir))
	if err != nil {
		return err
	}
	defer func() { err = errors.Join(err, dir.Close()) }()

	// Files are independent, so they are cleaned up and written in parallel,
	// unless two are one file on a case-insensitive disk and the last must win.
	count := runtime.GOMAXPROCS(0)
	if differOnlyInCase(g.paths) {
		count = 1
	}
	errs := make([]error, len(g.paths))
	next := make(chan int)
	var workers sync.WaitGroup
	for range count {
		workers.Go(func() {
			var c cleaner
			for i := range next {
				errs[i] = g.write(dir, g.paths[i], &c)
			}
		})
	}
	for i := range g.paths {
		next <- i
	}
	close(next)
	workers.Wait()
	if err := errors.Join(errs...); err != nil {
		return err
	}

	written := make(map[string]bool, len(g.paths))
	for _, path := range g.paths {
		written[strings.TrimPrefix(path, g.dir+"/")] = true
	}

	g.content, g.paths, g.imports = nil, nil, nil

	empty, err := prune(dir, written)
	if err != nil {
		return fmt.Errorf("pruning %s: %w", filepath.Join(g.options.Base, g.dir), err)
	}
	if empty {
		return g.root.RemoveAll(g.dir)
	}

	return nil
}

func differOnlyInCase(paths []string) bool {
	seen := make(map[string]bool, len(paths))
	for _, path := range paths {
		lower := strings.ToLower(path)
		if seen[lower] {
			return true
		}
		seen[lower] = true
	}

	return false
}

// write cleans up one file's content with c, writes it into dir, and
// releases the content.
func (g *generator) write(dir *os.Root, path string, c *cleaner) error {
	file := g.content[path]
	body := c.clean(file.pieces)
	file.pieces, file.seen = nil, nil
	if list, ok := g.imports[path]; ok {
		c.scratch = c.scratch[:0]
		for _, from := range list.from {
			c.scratch = append(c.scratch, "import { "+strings.Join(unique(list.names[from]), ", ")+" } from '"+from+"'\n"...)
		}
		body = append(c.scratch, body...)
		c.scratch = body
	}
	if err := writeIfChanged(dir, strings.TrimPrefix(path, g.dir+"/"), body); err != nil {
		return fmt.Errorf("writing %s: %w", filepath.Join(g.options.Base, path), err)
	}

	return nil
}

func writeIfChanged(root *os.Root, name string, content []byte) error {
	if info, err := root.Stat(name); err == nil && info.Size() == int64(len(content)) {
		if existing, err := root.ReadFile(name); err == nil && bytes.Equal(existing, content) {
			return nil
		}
	}
	if err := root.MkdirAll(path.Dir(name), 0o755); err != nil {
		return err
	}

	return root.WriteFile(name, content, 0o644)
}

// prune deletes unwritten files and empty directories in root, keeping
// dotfiles and directory symlinks as PHP does, and reports if root is empty.
func prune(root *os.Root, written map[string]bool) (bool, error) {
	err := fs.WalkDir(root.FS(), ".", func(path string, entry fs.DirEntry, err error) error {
		if err != nil {
			return err
		}
		if path != "." && strings.HasPrefix(entry.Name(), ".") {
			if entry.IsDir() {
				return fs.SkipDir
			}

			return nil
		}
		if entry.IsDir() || written[path] || linksToDirectory(root, path, entry) {
			return nil
		}

		return root.Remove(path)
	})
	if err != nil {
		return false, err
	}

	return pruneEmpty(root, ".")
}

// linksToDirectory reports whether entry is a symlink to a directory, or to
// something outside root that can't be inspected.
func linksToDirectory(root *os.Root, path string, entry fs.DirEntry) bool {
	if entry.Type()&fs.ModeSymlink == 0 {
		return false
	}
	info, err := root.Stat(path)

	return err == nil && info.IsDir() || err != nil && !errors.Is(err, fs.ErrNotExist)
}

// pruneEmpty deletes dir's empty subdirectories and reports whether dir then
// holds nothing but dotfiles. The caller deletes dir itself.
func pruneEmpty(root *os.Root, dir string) (bool, error) {
	entries, err := fs.ReadDir(root.FS(), dir)
	if err != nil {
		return false, err
	}

	visible := false
	for _, entry := range entries {
		if strings.HasPrefix(entry.Name(), ".") {
			continue
		}
		if !entry.IsDir() {
			visible = true
			continue
		}
		sub := path.Join(dir, entry.Name())
		empty, err := pruneEmpty(root, sub)
		if err != nil {
			return false, err
		}
		if !empty {
			visible = true
			continue
		}
		if err := root.RemoveAll(sub); err != nil {
			return false, err
		}
	}

	return !visible, nil
}

// joinPaths joins paths as Laravel's join_paths does for string segments,
// skipping empty ones.
func joinPaths(base string, paths ...string) string {
	var b strings.Builder
	b.WriteString(base)
	for _, path := range paths {
		if path == "" {
			continue
		}
		b.WriteByte('/')
		b.WriteString(strings.TrimLeft(path, "/"))
	}

	return b.String()
}

// groupBy groups routes by key in the order each key first appears, keeping
// only the routes that keep accepts.
func groupBy(routes []Route, key func(Route) string, keep func(Route) bool) ([]string, map[string][]Route) {
	var keys []string
	groups := map[string][]Route{}
	for _, route := range routes {
		if keep != nil && !keep(route) {
			continue
		}
		k := key(route)
		if _, ok := groups[k]; !ok {
			keys = append(keys, k)
		}
		groups[k] = append(groups[k], route)
	}

	return keys, groups
}

func unique(values []string) []string {
	seen := make(map[string]bool, len(values))
	kept := values[:0:0]
	for _, value := range values {
		if !seen[value] {
			seen[value] = true
			kept = append(kept, value)
		}
	}

	return kept
}

// undotKey is key as join_paths sees an undot key: PHP stores "0" as the
// integer 0, which join_paths skips.
func undotKey(key string) string {
	if key == "0" {
		return ""
	}

	return key
}
