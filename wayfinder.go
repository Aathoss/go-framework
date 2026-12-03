package laravel

import (
	"context"
	"flag"
	"path/filepath"

	"go.laravel.com/console"
	"go.laravel.com/internal/wayfinder"
	"go.laravel.com/internal/wayfinder/source"
)

// wayfinderGenerateCommand writes typed TypeScript functions for the
// application's routes, as Laravel Wayfinder does for PHP applications.
type wayfinderGenerateCommand struct {
	app *App

	path                               string
	skipActions, skipRoutes, skipForms bool
	skipDatabase, withForm             bool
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
}

func (w *wayfinderGenerateCommand) Run(_ context.Context, c *console.Console) error {
	cfg := w.app.Config()
	base := w.path
	if base == "" {
		base = filepath.Join(cfg.App.BasePath, "resources", "js", "wayfinder")
	} else if !filepath.IsAbs(base) {
		base = filepath.Join(cfg.App.BasePath, base)
	}

	module := source.Open(cfg.App.BasePath)
	types, err := module.Types()
	if err != nil {
		return err
	}
	routes := wayfinder.Convert(w.app.Routes(), cfg.App.URL, module)
	err = wayfinder.Generate(routes, wayfinder.Options{
		Base:        base,
		SkipActions: w.skipActions,
		SkipRoutes:  w.skipRoutes,
		SkipForms:   w.skipForms,
		Types:       types,
		Env:         wayfinder.ReadEnv(cfg.App.BasePath),
		Echo:        wayfinder.UsesEcho(cfg.App.BasePath),
	})
	if err != nil {
		return err
	}

	c.Info("[Wayfinder] Generated TypeScript in " + base)

	return nil
}
