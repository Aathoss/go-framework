package wayfinder

import (
	"encoding/json"
	"errors"
	"io/fs"
	"os"
	"path/filepath"
	"slices"
	"strings"
	"testing"
	"time"

	"github.com/google/go-cmp/cmp"

	"go.laravel.com/internal/wayfinder/source"
)

// The fixture holds the route values that PHP Wayfinder's next branch
// computes for its workbench, and the files it generates from them, with
// and without form variants. Its barrels list entries by name. It holds no
// types, so types.d.ts, which only lists the handlers' requests here, is
// left out.
func TestGenerateMatchesPHPWayfinder(t *testing.T) {
	var routes []Route
	data, err := os.ReadFile(filepath.Join("testdata", "next", "routes.json"))
	if err != nil {
		t.Fatal(err)
	}
	if err := json.Unmarshal(data, &routes); err != nil {
		t.Fatal(err)
	}

	for _, skipForms := range []bool{false, true} {
		expected := filepath.Join("testdata", "next", "expected")
		if skipForms {
			expected += "-noform"
		}
		t.Run(expected, func(t *testing.T) {
			base := t.TempDir()
			if _, err := Generate(routes, Options{Base: base, SkipForms: skipForms}); err != nil {
				t.Fatal(err)
			}
			compareTrees(t, readTree(t, expected), withoutTypes(readTree(t, base)))

			// A second run must rewrite a generated file edited to text of the
			// same size.
			name := "routes/index.ts"
			edited := header + strings.Repeat("Z", len(readTree(t, base)[name])-len(header))
			if err := os.WriteFile(filepath.Join(base, name), []byte(edited), 0o600); err != nil {
				t.Fatal(err)
			}
			if _, err := Generate(routes, Options{Base: base, SkipForms: skipForms}); err != nil {
				t.Fatal(err)
			}
			compareTrees(t, readTree(t, expected), withoutTypes(readTree(t, base)))
		})
	}
}

func withoutTypes(tree map[string]string) map[string]string {
	delete(tree, "types.d.ts")

	return tree
}

func compareTrees(t *testing.T, want, got map[string]string) {
	t.Helper()
	for path := range want {
		if _, ok := got[path]; !ok {
			t.Errorf("%s wasn't generated", path)
		}
	}
	for path, content := range got {
		expected, ok := want[path]
		if !ok {
			t.Errorf("%s was generated, but PHP doesn't generate it", path)
			continue
		}
		if diff := cmp.Diff(expected, content); diff != "" {
			t.Errorf("%s differs from PHP's (-php +go):\n%s", path, diff)
		}
	}
}

func TestGenerateDeletesFilesFromEarlierRuns(t *testing.T) {
	base := t.TempDir()
	stale := filepath.Join(base, "routes", "old", "index.ts")
	hidden := filepath.Join(base, "routes", ".keep")
	for _, path := range []string{stale, hidden} {
		if err := os.MkdirAll(filepath.Dir(path), 0o750); err != nil {
			t.Fatal(err)
		}
		if err := os.WriteFile(path, []byte(header), 0o600); err != nil {
			t.Fatal(err)
		}
	}

	routes := []Route{{Controller: `\Closure`, Method: "__invoke", Name: "home", URI: "/", Verbs: []Verb{NewVerb("get"), NewVerb("head")}}}
	if _, err := Generate(routes, Options{Base: base}); err != nil {
		t.Fatal(err)
	}

	if _, err := os.Stat(filepath.Dir(stale)); !os.IsNotExist(err) {
		t.Errorf("the stale routes/old directory is still there (%v)", err)
	}
	if _, err := os.Stat(hidden); err != nil {
		t.Errorf("the dotfile was deleted: %v", err)
	}
	if _, err := os.Stat(filepath.Join(base, "routes", "index.ts")); err != nil {
		t.Errorf("routes/index.ts wasn't written: %v", err)
	}
}

func TestBarrelMergesADirectoryIntoTheFileOfTheSameName(t *testing.T) {
	files := Render([]Route{
		{Controller: "app/handlers/auth.Login", HasController: true, Namespace: "app.handlers.auth", Method: "login", URI: "/login", Verbs: []Verb{NewVerb("post")}},
		{Controller: "app/handlers/auth.(*Session).Destroy", HasController: true, Namespace: "app.handlers.auth.Session", Method: "destroy", URI: "/logout", Verbs: []Verb{NewVerb("post")}},
	}, Options{SkipRoutes: true})

	barrel := files["app/handlers/index.ts"]
	for _, want := range []string{
		`import auth from "./auth";`,
		`import authNamespace from "./auth/index";`,
		"    auth: Object.assign(auth, authNamespace),\n",
	} {
		if !strings.Contains(barrel, want) {
			t.Errorf("app/handlers/index.ts is missing %q:\n%s", want, barrel)
		}
	}
}

func readTree(t *testing.T, root string) map[string]string {
	t.Helper()
	tree := os.DirFS(root)
	files := map[string]string{}
	err := fs.WalkDir(tree, ".", func(path string, entry fs.DirEntry, err error) error {
		if err != nil || entry.IsDir() {
			return err
		}
		content, err := fs.ReadFile(tree, path)
		files[path] = string(content)

		return err
	})
	if err != nil {
		t.Fatal(err)
	}

	return files
}

func TestGenerateFollowsSymlinkedOutputAndKeepsLinkedDirectories(t *testing.T) {
	base, shared, kept := t.TempDir(), t.TempDir(), t.TempDir()
	if err := os.Symlink(shared, filepath.Join(base, "routes")); err != nil {
		t.Fatal(err)
	}
	if err := os.Symlink(kept, filepath.Join(shared, "linked")); err != nil {
		t.Fatal(err)
	}
	if err := os.Symlink(kept, filepath.Join(shared, "admin")); err != nil {
		t.Fatal(err)
	}
	userFile := filepath.Join(shared, "user-file.ts")
	if err := os.WriteFile(userFile, []byte("export {}"), 0o600); err != nil {
		t.Fatal(err)
	}

	verbs := []Verb{NewVerb("get"), NewVerb("head")}
	routes := []Route{
		{Controller: `\Closure`, Method: "__invoke", Name: "home", URI: "/", Verbs: verbs},
		{Controller: `\Closure`, Method: "__invoke", Name: "admin.users", URI: "/admin/users", Verbs: verbs},
	}
	if _, err := Generate(routes, Options{Base: base}); err != nil {
		t.Fatal(err)
	}

	if _, err := os.Stat(filepath.Join(shared, "index.ts")); err != nil {
		t.Errorf("routes/index.ts wasn't written through the symlink: %v", err)
	}
	if _, err := os.Stat(filepath.Join(kept, "index.ts")); err != nil {
		t.Errorf("routes/admin/index.ts wasn't written through the nested symlink: %v", err)
	}
	if _, err := os.Stat(userFile); err != nil {
		t.Errorf("a file behind the symlinked directory was pruned: %v", err)
	}
	if _, err := os.Lstat(filepath.Join(shared, "linked")); err != nil {
		t.Errorf("the symlinked directory was deleted: %v", err)
	}
}

func TestGenerateWritesTheBarrelLastWhenTwoPathsNameOneFile(t *testing.T) {
	// a..b.c's file is routes/a//b/index.ts, which is also routes/a/b's barrel.
	routes := []Route{
		{Controller: `\Closure`, Method: "__invoke", Name: "a..b.c", URI: "/c", Verbs: []Verb{NewVerb("get")}},
	}
	want := Render(routes, Options{})["routes/a/b/index.ts"]
	for range 20 {
		base := t.TempDir()
		if _, err := Generate(routes, Options{Base: base}); err != nil {
			t.Fatal(err)
		}
		got, err := os.ReadFile(filepath.Join(base, "routes", "a", "b", "index.ts"))
		if err != nil {
			t.Fatal(err)
		}
		if string(got) != want {
			t.Fatalf("routes/a/b/index.ts = %q, want the barrel %q", got, want)
		}
	}
}

func TestGenerateChecksAndPrunesOnlyItsOwnFiles(t *testing.T) {
	base := t.TempDir()
	verbs := []Verb{NewVerb("get")}
	routes := []Route{
		{Controller: `\Closure`, Method: "__invoke", Name: "home", URI: "/", Verbs: verbs},
		{Controller: `\Closure`, Method: "__invoke", Name: "posts.index", URI: "/posts", Verbs: verbs},
	}
	write := func(name, content string) {
		t.Helper()
		if err := os.MkdirAll(filepath.Dir(filepath.Join(base, name)), 0o755); err != nil {
			t.Fatal(err)
		}
		if err := os.WriteFile(filepath.Join(base, name), []byte(content), 0o600); err != nil {
			t.Fatal(err)
		}
	}
	if _, err := Generate(routes, Options{Base: base}); err != nil {
		t.Fatal(err)
	}
	write("routes/stale/index.ts", header+"export {}")
	write("mine.ts", "export {}")
	old := time.Date(2020, 1, 1, 0, 0, 0, 0, time.UTC)
	if err := os.Chtimes(filepath.Join(base, "index.ts"), old, old); err != nil {
		t.Fatal(err)
	}

	changes, err := Generate(routes[:1], Options{Base: base, Check: true})
	if err != nil {
		t.Fatal(err)
	}
	if len(changes.Written) > 0 ||
		!slices.Equal(changes.Removed, []string{"routes/posts/index.ts", "routes/stale/index.ts"}) {
		t.Errorf("--check reports %+v", changes)
	}
	if _, err := os.Stat(filepath.Join(base, "routes/stale/index.ts")); err != nil {
		t.Errorf("--check removed a file: %v", err)
	}

	if _, err := Generate(routes[:1], Options{Base: base}); err != nil {
		t.Fatal(err)
	}
	if _, err := os.Stat(filepath.Join(base, "routes/stale")); !os.IsNotExist(err) {
		t.Errorf("a stale generated file or its directory was kept: %v", err)
	}
	if _, err := os.Stat(filepath.Join(base, "mine.ts")); err != nil {
		t.Errorf("a file without the header was removed: %v", err)
	}

	changes, err = Generate(routes[:1], Options{Base: base, Check: true})
	if err != nil || len(changes.Written)+len(changes.Removed) > 0 {
		t.Errorf("an up-to-date directory reports %+v, %v", changes, err)
	}
	if after, err := os.Stat(filepath.Join(base, "index.ts")); err != nil || !after.ModTime().Equal(old) {
		t.Errorf("the unchanged helper was rewritten: %v", err)
	}

	write("routes/index.ts", "export const home = 1")
	var foreign *ForeignFileError
	if _, err := Generate(routes[:1], Options{Base: base}); !errors.As(err, &foreign) {
		t.Errorf("a file Wayfinder didn't write was replaced: %v", err)
	}
}

func TestGenerateKeepsWhatItDidntWrite(t *testing.T) {
	base := t.TempDir()
	for _, dir := range []string{"storage/logs", "empty"} {
		if err := os.MkdirAll(filepath.Join(base, dir), 0o750); err != nil {
			t.Fatal(err)
		}
	}
	if err := os.WriteFile(filepath.Join(base, "storage/logs/.gitignore"), []byte("*"), 0o600); err != nil {
		t.Fatal(err)
	}
	routes := []Route{{Controller: `\Closure`, Method: "__invoke", Name: "home", URI: "/", Verbs: []Verb{NewVerb("get")}}}
	if _, err := Generate(routes, Options{Base: base}); err != nil {
		t.Fatal(err)
	}
	for _, kept := range []string{"storage/logs/.gitignore", "empty"} {
		if _, err := os.Stat(filepath.Join(base, kept)); err != nil {
			t.Errorf("%s was removed: %v", kept, err)
		}
	}

	if err := os.WriteFile(filepath.Join(base, "index.ts"), []byte("export const mine = 1\n"), 0o600); err != nil {
		t.Fatal(err)
	}
	var foreign *ForeignFileError
	if _, err := Generate(routes, Options{Base: base}); !errors.As(err, &foreign) {
		t.Errorf("a root index.ts that isn't the helper was replaced: %v", err)
	}
}

func TestGenerateRenamesARouteOnlyByCase(t *testing.T) {
	// A symlink makes routes/posts the same directory as routes/Posts, as a
	// case-insensitive disk does.
	base := t.TempDir()
	route := func(name string) []Route {
		return []Route{{Controller: `\Closure`, Method: "__invoke", Name: name, URI: "/posts", Verbs: []Verb{NewVerb("get")}}}
	}
	if _, err := Generate(route("Posts.index"), Options{Base: base}); err != nil {
		t.Fatal(err)
	}
	if err := os.Symlink("Posts", filepath.Join(base, "routes", "posts")); err != nil {
		t.Fatal(err)
	}
	if _, err := Generate(route("posts.index"), Options{Base: base}); err != nil {
		t.Fatal(err)
	}
	if _, err := os.Stat(filepath.Join(base, "routes", "posts", "index.ts")); err != nil {
		t.Errorf("the renamed route's file was removed after it was written: %v", err)
	}
}

func TestGenerateRunsAtTheSameTime(t *testing.T) {
	data, err := os.ReadFile(filepath.Join("testdata", "next", "routes.json"))
	if err != nil {
		t.Fatal(err)
	}
	var routes []Route
	if err := json.Unmarshal(data, &routes); err != nil {
		t.Fatal(err)
	}
	base := t.TempDir()
	for range 20 {
		errs := make(chan error, 2)
		for range 2 {
			go func() {
				_, err := Generate(routes, Options{Base: base})
				errs <- err
			}()
		}
		for range 2 {
			if err := <-errs; err != nil {
				t.Fatal(err)
			}
		}
	}
}

// BenchmarkGenerate generates PHP Wayfinder's workbench routes, with forms,
// into a fresh directory each time.
func BenchmarkGenerate(b *testing.B) {
	data, err := os.ReadFile(filepath.Join("testdata", "next", "routes.json"))
	if err != nil {
		b.Fatal(err)
	}
	var routes []Route
	if err := json.Unmarshal(data, &routes); err != nil {
		b.Fatal(err)
	}

	b.ReportAllocs()
	for b.Loop() {
		if _, err := Generate(routes, Options{Base: b.TempDir()}); err != nil {
			b.Fatal(err)
		}
	}
}

func TestRenderNamesTheInertiaComponents(t *testing.T) {
	routes := []Route{
		{See: "app/handlers.Dashboard", Controller: "app/handlers.Dashboard", HasController: true, Namespace: "app.handlers", Method: "dashboard", URI: "/dashboard", Verbs: []Verb{NewVerb("get"), NewVerb("head")}},
		{See: "app/handlers.Conditional", Controller: "app/handlers.Conditional", HasController: true, Namespace: "app.handlers", Method: "conditional", URI: "/conditional", Verbs: []Verb{NewVerb("get"), NewVerb("head")}},
	}
	pages := []source.Page{
		{Component: "Dashboard", See: "app/handlers.Dashboard"},
		{Component: "Conditional/Authenticated", See: "app/handlers.Conditional"},
		{Component: "Conditional/Guest", See: "app/handlers.Conditional"},
		{Component: "Conditional/Guest", See: "app/handlers.Conditional"},
	}
	// The lines PHP Wayfinder next writes with WAYFINDER_GENERATE_INERTIA_COMPONENT.
	want := []string{
		"    component: \"Dashboard\",\n} satisfies RouteDefinition<[\"get\",\"head\"], string>",
		`dashboard.withComponent = (options?: RouteQueryOptions) => ({ ...dashboard(options), component: "Dashboard" })`,
		`dashboardForm.withComponent = (options?: RouteQueryOptions) => ({ ...dashboardForm(options), component: "Dashboard" })`,
		"    component: { \"Conditional/Authenticated\": \"Conditional/Authenticated\", \"Conditional/Guest\": \"Conditional/Guest\" },\n} satisfies RouteDefinition<[\"get\",\"head\"], Record<string, string>>",
		`conditional.withComponent = (component: "Conditional/Authenticated" | "Conditional/Guest", options?: RouteQueryOptions) => ({ ...conditional(options), component })`,
		`conditionalForm.withComponent = (component: "Conditional/Authenticated" | "Conditional/Guest", options?: RouteQueryOptions) => ({ ...conditionalForm(options), component })`,
	}

	file := Render(routes, Options{InertiaComponent: true, Types: source.Types{Pages: pages}})["app/handlers.ts"]
	for _, line := range want {
		if !strings.Contains(file, line) {
			t.Errorf("app/handlers.ts is missing %q:\n%s", line, file)
		}
	}
	if file := Render(routes, Options{Types: source.Types{Pages: pages}})["app/handlers.ts"]; strings.Contains(file, "component") {
		t.Errorf("app/handlers.ts names a component without InertiaComponent:\n%s", file)
	}
}
