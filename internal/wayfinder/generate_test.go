package wayfinder

import (
	"bytes"
	"encoding/json"
	"io/fs"
	"os"
	"path/filepath"
	"testing"

	"github.com/google/go-cmp/cmp"
)

// Each fixture holds the route values PHP Wayfinder computes for an app and
// the files PHP generates from them: its workbench, then edge-case probes.
func TestGenerateMatchesPHPWayfinder(t *testing.T) {
	for _, fixture := range []string{"workbench", "probe"} {
		var routes []Route
		data, err := os.ReadFile(filepath.Join("testdata", fixture, "routes.json"))
		if err != nil {
			t.Fatal(err)
		}
		if err := json.Unmarshal(data, &routes); err != nil {
			t.Fatal(err)
		}

		for _, withForm := range []bool{false, true} {
			expected := filepath.Join("testdata", fixture, "expected")
			if withForm {
				expected += "-form"
			}
			t.Run(expected, func(t *testing.T) {
				base := t.TempDir()
				if err := Generate(routes, Options{Base: base, WithForm: withForm}); err != nil {
					t.Fatal(err)
				}
				compareTrees(t, readTree(t, expected), readTree(t, base))

				// A second run must rewrite a file changed to text of the same size.
				for name, content := range readTree(t, base) {
					if err := os.WriteFile(filepath.Join(base, name), bytes.Repeat([]byte("Z"), len(content)), 0o600); err != nil {
						t.Fatal(err)
					}

					break
				}
				if err := Generate(routes, Options{Base: base, WithForm: withForm}); err != nil {
					t.Fatal(err)
				}
				compareTrees(t, readTree(t, expected), readTree(t, base))
			})
		}
	}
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

	routes := []Route{{Controller: `\Closure`, Name: "home", NamedMethod: "home", URI: "/", Verbs: []string{"get", "head"}}}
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

	routes := []Route{{Controller: `\Closure`, Name: "home", NamedMethod: "home", URI: "/", Verbs: []string{"get", "head"}}}
	if err := Generate(routes, Options{Base: base}); err != nil {
		t.Fatal(err)
	}

	if _, err := os.Stat(filepath.Join(shared, "index.ts")); err != nil {
		t.Errorf("routes/index.ts wasn't written through the symlink: %v", err)
	}
	if _, err := os.Lstat(filepath.Join(shared, "linked")); err != nil {
		t.Errorf("the symlinked directory was deleted: %v", err)
	}
}

// BenchmarkGenerate generates PHP Wayfinder's workbench routes, with forms,
// into a fresh directory each time.
func BenchmarkGenerate(b *testing.B) {
	data, err := os.ReadFile(filepath.Join("testdata", "workbench", "routes.json"))
	if err != nil {
		b.Fatal(err)
	}
	var routes []Route
	if err := json.Unmarshal(data, &routes); err != nil {
		b.Fatal(err)
	}

	b.ReportAllocs()
	for b.Loop() {
		if err := Generate(routes, Options{Base: b.TempDir(), WithForm: true}); err != nil {
			b.Fatal(err)
		}
	}
}
