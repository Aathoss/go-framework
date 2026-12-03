package laravel

import (
	"context"
	"flag"
	"os"
	"path/filepath"
	"strings"

	"go.laravel.com/config"
	"go.laravel.com/console"
	"go.laravel.com/internal/wayfinder"
	"go.laravel.com/internal/wayfinder/source"
	"go.laravel.com/str"
)

// wayfinderGenerateCommand writes typed TypeScript functions for the
// application's routes, as Laravel Wayfinder does for PHP applications.
type wayfinderGenerateCommand struct {
	app *App

	path                               string
	skipActions, skipRoutes, skipForms bool
	skipDatabase, withForm, check      bool
}

func (*wayfinderGenerateCommand) Name() string { return "wayfinder:generate" }

func (*wayfinderGenerateCommand) Description() string {
	return "Generate TypeScript definitions for your routes and handlers"
}

func (w *wayfinderGenerateCommand) Flags(flags *flag.FlagSet) {
	flags.StringVar(&w.path, "path", "", "The `directory` to write into, resources/js/wayfinder by default")
	flags.BoolVar(&w.skipActions, "skip-actions", false, "Skip generating the handlers' files")
	flags.BoolVar(&w.skipRoutes, "skip-routes", false, "Skip generating the named routes' files")
	flags.BoolVar(&w.skipDatabase, "skip-database", false, "Accepted for parity with PHP Wayfinder; model types always come from the source")
	flags.BoolVar(&w.skipForms, "skip-forms", false, "Skip the .form variants for HTML forms")
	flags.BoolVar(&w.withForm, "with-form", false, "Accepted for the Wayfinder Vite plugin; form variants are on unless --skip-forms is given")
	flags.BoolVar(&w.check, "check", false, "Write nothing, and fail if any file is out of date")
}

func (w *wayfinderGenerateCommand) Run(_ context.Context, c *console.Console) error {
	base := w.path
	if base == "" {
		base = filepath.Join("resources", "js", "wayfinder")
	}
	if !filepath.IsAbs(base) {
		base = filepath.Join(w.app.Config().App.BasePath, base)
	}

	changes, err := w.app.generateWayfinder(wayfinder.Options{
		Base:        base,
		SkipActions: w.skipActions,
		SkipRoutes:  w.skipRoutes,
		SkipForms:   w.skipForms,
		Check:       w.check,
	})
	if err != nil {
		return err
	}
	count := len(changes.Written) + len(changes.Removed)
	if count == 0 {
		c.Successf("The TypeScript in `%s` is up to date.", base)

		return nil
	}
	if !w.check {
		c.Successf("Updated %d TypeScript %s in `%s`.", count, str.Plural("file", count), base)

		return nil
	}
	lines := []string{"The TypeScript in `" + base + "` is out of date, so run `wayfinder:generate`:"}
	for _, p := range changes.Written {
		lines = append(lines, "  `"+p+"` is out of date")
	}
	for _, p := range changes.Removed {
		lines = append(lines, "  `"+p+"` is no longer generated")
	}
	c.Error(strings.Join(lines, "\n"))

	return console.Exit(1)
}

// generateWayfinder reads the application's routes and source, and
// generates their TypeScript with options. It reads the source, not the
// database, so it needs no service the application connects to.
func (a *App) generateWayfinder(options wayfinder.Options) (wayfinder.Changes, error) {
	cfg := a.Config()
	module := source.Open(cfg.App.BasePath)
	types, err := module.Types()
	if err != nil {
		return wayfinder.Changes{}, err
	}
	options.Types = types
	options.Env = wayfinder.ReadEnv(cfg.App.BasePath)
	options.Echo = wayfinder.UsesEcho(cfg.App.BasePath)

	return wayfinder.Generate(wayfinder.Convert(a.Routes(), cfg.App.URL, module), options)
}

// refreshWayfinder regenerates resources/js/wayfinder when serve starts in
// the local environment of an application with a frontend, so the
// TypeScript follows the routes. It warns rather than stop serve.
func (a *App) refreshWayfinder(c *console.Console) {
	cfg := a.Config()
	if cfg.App.Env != config.Local {
		return
	}
	frontend := filepath.Join(cfg.App.BasePath, "resources", "js")
	if info, err := os.Stat(frontend); err != nil || !info.IsDir() {
		return
	}
	base := filepath.Join(frontend, "wayfinder")
	changes, err := a.generateWayfinder(wayfinder.Options{Base: base})
	switch {
	case err != nil:
		c.Warnf("Wayfinder couldn't update `%s`: %v", base, err)
	case len(changes.Written)+len(changes.Removed) > 0:
		count := len(changes.Written) + len(changes.Removed)
		c.Infof("Updated %d TypeScript %s in `%s`.", count, str.Plural("file", count), base)
	}
}
