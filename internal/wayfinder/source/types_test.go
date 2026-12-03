package source_test

import (
	"os"
	"path/filepath"
	"slices"
	"testing"

	"go.laravel.com/internal/wayfinder/source"
)

// plain writes a type's references as Import.Path.Name.
func plain(ts string) string {
	return source.Refs(ts, func(importPath, name string) string { return importPath + "." + name })
}

func TestTypes(t *testing.T) {
	types, err := source.Open("testdata/types").Types()
	if err != nil {
		t.Fatal(err)
	}

	decls := map[string]source.Decl{}
	for _, d := range types.Decls {
		decls[d.ImportPath+"."+d.Name] = d
	}
	for name, want := range map[string]string{
		// encoding/json/v2: json names, else the Go name; - and unexported
		// fields hidden; omitzero makes a key optional and drops null.
		"example.com/app/models.Post": "{ id: number, title: string, body: string | null, status: example.com/app/models.Status, " +
			"published_at?: string, author?: example.com/app/models.Author, Tags: string[] }",
		"example.com/app/models.Author":   "{ id: number, posts?: example.com/app/models.Post[] }",
		"example.com/app/models.Status":   `"draft" | "published"`,
		"example.com/app/models.Priority": "1 | 2",
		// Input fields are optional unless their rules require them.
		"example.com/app/handlers.StorePost":  "{ title: string, body?: string | null, status?: string }",
		"example.com/app/handlers.Dashboard":  "{ total: number }",
		"example.com/app/events.OrderShipped": "{ order_id: number }",
	} {
		if got := plain(decls[name].Type); got != want {
			t.Errorf("%s = %s, want %s", name, got, want)
		}
	}
	if _, ok := decls["example.com/app/models.Debug"]; ok {
		t.Error("Debug is marked //wayfinder:ignore but was declared")
	}
	if _, ok := decls["example.com/app/models.User"]; ok {
		t.Error("User is renamed Author but was declared as User")
	}
	if got := decls["example.com/app/models.Status"]; got.Doc[0] != "Status is a post's state." || got.Path != "models/models.go" {
		t.Errorf("Status's doc and path = %q, %s", got.Doc, got.Path)
	}

	pages := map[string]source.Page{}
	for _, p := range types.Pages {
		pages[p.Component] = p
	}
	if got, want := plain(pages["posts/show"].Props), "{ post: example.com/app/models.Post, auth: { user: string }, count: number, "+
		"debug: unknown, related?: example.com/app/models.Post[] }"; got != want {
		t.Errorf("posts/show's props = %s, want %s", got, want)
	}
	if got := plain(pages["Dashboard"].Props); got != "example.com/app/handlers.Dashboard" {
		t.Errorf("Dashboard's props = %s", got)
	}

	if got, want := plain(types.Shared), "{ appName: string, user: example.com/app/models.Author | null }"; got != want || !types.AllErrors {
		t.Errorf("shared = %s, %t, want %s, true", got, types.AllErrors, want)
	}
	if !slices.Equal(types.Channels, []string{"orders.{order}", "user.{id}.notifications"}) {
		t.Errorf("channels = %v", types.Channels)
	}
	if len(types.Events) != 2 || types.Events[1].Name != "ping" || types.Events[1].Payload != "{ at: string }" {
		t.Errorf("events = %+v", types.Events)
	}
	if got := plain(types.Requests["example.com/app/handlers.Store"]); got != "example.com/app/handlers.StorePost" {
		t.Errorf("Store's request = %s", got)
	}
}

func TestTypesRejectsTwoTypesOfOneName(t *testing.T) {
	dir := t.TempDir()
	write := func(name, content string) {
		t.Helper()
		if err := os.WriteFile(filepath.Join(dir, name), []byte(content), 0o600); err != nil {
			t.Fatal(err)
		}
	}
	write("go.mod", "module example.com/clash\n")
	write("a.go", "package clash\n\n//wayfinder:type\ntype A struct{}\n\n//wayfinder:type\n//wayfinder:rename A\ntype B struct{}\n")
	if _, err := source.Open(dir).Types(); err == nil {
		t.Error("two types named A in one package were accepted")
	}
}
