package wayfinder

import (
	"bytes"
	"encoding/json"
	"io/fs"
	"os"
	"path/filepath"
	"strings"
	"testing"

	"github.com/google/go-cmp/cmp"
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
			if err := Generate(routes, Options{Base: base, SkipForms: skipForms}); err != nil {
				t.Fatal(err)
			}
			compareTrees(t, readTree(t, expected), withoutTypes(readTree(t, base)))

			// A second run must rewrite a file changed to text of the same size.
			for name, content := range readTree(t, base) {
				if err := os.WriteFile(filepath.Join(base, name), bytes.Repeat([]byte("Z"), len(content)), 0o600); err != nil {
					t.Fatal(err)
				}

				break
			}
			if err := Generate(routes, Options{Base: base, SkipForms: skipForms}); err != nil {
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
		if err := os.WriteFile(path, nil, 0o600); err != nil {
			t.Fatal(err)
		}
	}

	routes := []Route{{Controller: `\Closure`, Method: "__invoke", Name: "home", URI: "/", Verbs: []Verb{NewVerb("get"), NewVerb("head")}}}
	if err := Generate(routes, Options{Base: base}); err != nil {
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
	if err := Generate(routes, Options{Base: base}); err != nil {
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
		if err := Generate(routes, Options{Base: base}); err != nil {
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
		if err := Generate(routes, Options{Base: b.TempDir()}); err != nil {
			b.Fatal(err)
		}
	}
}
