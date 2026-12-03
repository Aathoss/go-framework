package laravel_test

import (
	"bytes"
	"context"
	"errors"
	"os"
	"path/filepath"
	"strings"
	"testing"

	laravel "go.laravel.com"
	"go.laravel.com/config"
	"go.laravel.com/console"
	"go.laravel.com/crypt"
	"go.laravel.com/internal/wayfinder/testapp"
)

func generate(t *testing.T, appURL string, args ...string) string {
	t.Helper()
	root, err := os.Getwd()
	if err != nil {
		t.Fatal(err)
	}
	cfg := config.Default()
	cfg.App.Env = config.Testing
	cfg.App.Key = crypt.GenerateKey(cfg.App.Cipher)
	cfg.App.BasePath = root
	cfg.App.URL = appURL

	app, err := laravel.New(laravel.Options{
		Config: cfg,
		Routes: laravel.Routes{Web: testapp.Web},
	})
	if err != nil {
		t.Fatal(err)
	}

	dir := t.TempDir()
	var out, errs bytes.Buffer
	args = append([]string{"wayfinder:generate", "--path=" + dir}, args...)
	if err := app.Call(t.Context(), console.New(nil, &out, &errs), args...); err != nil {
		t.Fatalf("wayfinder:generate: %v\n%s", err, errs.String())
	}
	if !strings.Contains(errs.String(), "[Wayfinder] Generated TypeScript in "+dir) {
		t.Errorf("output = %q", errs.String())
	}

	return dir
}

func read(t *testing.T, path string) string {
	t.Helper()
	data, err := os.ReadFile(path)
	if err != nil {
		t.Fatal(err)
	}

	return string(data)
}

const handlers = "go_laravel_com/internal/wayfinder/testapp/handlers/"

func TestGenerate(t *testing.T) {
	dir := generate(t, "http://localhost")

	posts := read(t, filepath.Join(dir, handlers+"posts.ts"))
	for _, want := range []string{
		" * @see go.laravel.com/internal/wayfinder/testapp/handlers/posts.Show\n * @see internal/wayfinder/testapp/handlers/posts/posts.go:15\n",
		"export const show = (args: { post: number | { id: number } }",
		"export const byPermalink = (args: { post: string | { permalink: string } }",
		"export const team = (args: { team: string | { slug: string } }",
		"export const deleteMethod = (args: { post: string | number }",
		"const posts = {\n    index,\n    show,\n    delete: deleteMethod,\n    byPermalink,\n    team,\n    archive,\n    comment,\n    tag,\n}",
		"export const comment = (args: { comment: number | { id: number } }",
		"(args: { tag: number | { score: number } }",
		"export const archive = {\n    \"/archive\": archive",
		"export const index = {\n    \"//{team}.example.com/home\": index",
	} {
		if !strings.Contains(posts, want) {
			t.Errorf("posts.ts is missing %q", want)
		}
	}
	for file, want := range map[string]string{
		"posts/Admin.ts":    "export const htmlReport = ",
		"posts/Pages.ts":    "export const index = ",
		"posts/Resource.ts": "export const show = ",
	} {
		if got := read(t, filepath.Join(dir, handlers+file)); !strings.Contains(got, want) {
			t.Errorf("%s is missing %q:\n%s", file, want, got)
		}
	}
	if entries, _ := os.ReadDir(dir); len(entries) != 4 {
		t.Errorf("%s holds %v, want only go_laravel_com, routes, index.ts, and types.d.ts: standard handlers have no actions", dir, entries)
	}
	types := read(t, filepath.Join(dir, "types.d.ts"))
	for _, want := range []string{
		"export namespace models {\n",
		"export type Post = { ID: number, Title: string, Slug: string }",
		"Posts?: go_laravel_com.internal.wayfinder.testapp.models.Post[]",
		"export namespace Admin {\n",
		"export type Request = Record<string, unknown>",
	} {
		if !strings.Contains(types, want) {
			t.Errorf("types.d.ts is missing %q:\n%s", want, types)
		}
	}

	routes := read(t, filepath.Join(dir, "routes/index.ts"))
	if !strings.Contains(routes, " * @see internal/wayfinder/testapp/routes.go:28\n * @route \"/about\"\n */\nexport const about = ") {
		t.Errorf("routes/index.ts has no about route pointing at its closure:\n%s", routes)
	}
	if !strings.Contains(routes, "export const hook = ") {
		t.Error("routes/index.ts has no hook route")
	}
	if strings.Contains(routes, "fallback") {
		t.Error("routes/index.ts names the fallback route")
	}
	if show := read(t, filepath.Join(dir, "routes/posts/index.ts")); !strings.Contains(show, "export const destroy = ") {
		t.Error("routes/posts/index.ts has no destroy route")
	}
}

func TestGeneratePrefixesTheAppURLPath(t *testing.T) {
	dir := generate(t, "https://example.com/app/")

	if posts := read(t, filepath.Join(dir, "routes/posts/index.ts")); !strings.Contains(posts, "url: \"/app/posts/{post}\",") {
		t.Errorf("routes/posts/index.ts does not prefix /app:\n%s", posts)
	}
}

func TestGenerateFlags(t *testing.T) {
	dir := generate(t, "http://localhost", "--skip-actions", "--skip-forms", "--with-form")

	if _, err := os.Stat(filepath.Join(dir, "go_laravel_com/internal/wayfinder/testapp/handlers")); !os.IsNotExist(err) {
		t.Errorf("--skip-actions wrote the handlers' files: %v", err)
	}
	if posts := read(t, filepath.Join(dir, "routes/posts/index.ts")); strings.Contains(posts, ".form = ") {
		t.Error("--skip-forms wrote form variants")
	}
}

func TestGenerateCheck(t *testing.T) {
	dir := generate(t, "http://localhost")
	root, err := os.Getwd()
	if err != nil {
		t.Fatal(err)
	}
	app := wayfinderApp(t, config.Testing, root)
	check := func() (string, error) {
		var errs bytes.Buffer
		err := app.Call(t.Context(), console.New(nil, &bytes.Buffer{}, &errs), "wayfinder:generate", "--path="+dir, "--check")

		return errs.String(), err
	}

	if out, err := check(); err != nil || !strings.Contains(out, "is up to date") {
		t.Fatalf("--check on fresh files = %v, %q", err, out)
	}
	stale := filepath.Join(dir, "routes/posts/index.ts")
	if err := os.WriteFile(stale, []byte("// This file is auto-generated by Laravel Wayfinder.\n// Do not edit this file directly, any changes will be overwritten.\n\n"), 0o600); err != nil {
		t.Fatal(err)
	}
	out, err := check()
	if exit, ok := errors.AsType[*console.ExitError](err); !ok || exit.Code != 1 || !strings.Contains(out, "routes/posts/index.ts is out of date") {
		t.Errorf("--check on a stale file = %v, %q, want exit 1 naming it", err, out)
	}
	if got := read(t, stale); strings.Contains(got, "export") {
		t.Error("--check rewrote the stale file")
	}
}

func TestServeRefreshesWayfinderLocally(t *testing.T) {
	base := t.TempDir()
	if err := os.MkdirAll(filepath.Join(base, "resources", "js"), 0o750); err != nil {
		t.Fatal(err)
	}
	app := wayfinderApp(t, config.Local, base)
	ctx, cancel := context.WithCancel(t.Context())
	cancel()
	var errs bytes.Buffer
	if err := app.Call(ctx, console.New(nil, &bytes.Buffer{}, &errs), "serve", "--port=0"); err != nil {
		t.Fatal(err)
	}
	if !strings.Contains(errs.String(), "TypeScript files in") {
		t.Errorf("serve didn't report the update: %q", errs.String())
	}
	if _, err := os.Stat(filepath.Join(base, "resources/js/wayfinder/routes/posts/index.ts")); err != nil {
		t.Errorf("serve didn't generate the TypeScript: %v", err)
	}
}

func wayfinderApp(t *testing.T, env config.Environment, basePath string) *laravel.App {
	t.Helper()
	cfg := config.Default()
	cfg.App.Env = env
	cfg.App.Key = crypt.GenerateKey(cfg.App.Cipher)
	cfg.App.BasePath = basePath
	cfg.App.URL = "http://localhost"
	app, err := laravel.New(laravel.Options{Config: cfg, Routes: laravel.Routes{Web: testapp.Web}})
	if err != nil {
		t.Fatal(err)
	}

	return app
}
