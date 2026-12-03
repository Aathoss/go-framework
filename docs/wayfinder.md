# Wayfinder

- [Introduction](#introduction)
- [Generating TypeScript](#generating-typescript)
    - [Command options](#command-options)
    - [Regenerating with Vite](#regenerating-with-vite)
- [Actions](#actions)
- [Named routes](#named-routes)
- [Parameters and models](#parameters-and-models)
- [Query strings](#query-strings)
- [Forms](#forms)
- [Differences from PHP Wayfinder](#differences-from-php-wayfinder)

<a name="introduction"></a>
## Introduction

[Wayfinder](https://github.com/laravel/wayfinder) generates typed TypeScript functions for your application's routes, so your frontend calls `show(post)` instead of hard-coding `/posts/${post.id}`. When a route's URI or parameters change, TypeScript points out every call that no longer matches.

The generated code is the same code PHP Wayfinder writes. The helper file, the function shapes, and the `routes` files are identical for an equivalent route list, so the functions work with [Inertia's](inertia.md) `Link`, `router.visit`, and `useForm` the same way they do in a Laravel PHP application.

<a name="generating-typescript"></a>
## Generating TypeScript

To generate the TypeScript, run the `wayfinder:generate` [console command](console.md):

```shell
laravel wayfinder:generate
```

The command reads your routes and your Go source. It doesn't connect to a database or start a server, so you may run it on a build server. It writes three directories into `resources/js`:

- `wayfinder` holds the helper that every generated file imports.
- `actions` holds a file for each handler package and receiver type, organized by Go import path.
- `routes` holds a file for each route name prefix, for every [named route](routing.md#named-routes).

The command deletes any other file in `actions` and `routes`, including files from earlier runs, so keep your own files elsewhere. Since the command recreates these directories, you may add them to your `.gitignore` file.

<a name="command-options"></a>
### Command options

The command accepts the same options as PHP Wayfinder:

| Option | Description |
| --- | --- |
| `--path=<directory>` | Write into another directory. A relative path resolves against your application's root. Defaults to `resources/js`. |
| `--skip-actions` | Don't generate the `actions` directory. |
| `--skip-routes` | Don't generate the `routes` directory. |
| `--with-form` | Add `.form` variants for HTML forms. |
| `--skip-database` | Accepted for compatibility with PHP Wayfinder. It has no effect, because model key types come from your Go source. |

<a name="regenerating-with-vite"></a>
### Regenerating with Vite

The [Wayfinder Vite plugin](https://www.npmjs.com/package/@laravel/vite-plugin-wayfinder) runs the command again when your routes or handlers change. To get started, install the plugin:

```shell
npm install -D @laravel/vite-plugin-wayfinder
```

Then add it to your `vite.config.ts` file. The plugin's defaults watch PHP files, so set `command` to the Go command and `patterns` to the Go files that should trigger a new run:

```ts
import { wayfinder } from '@laravel/vite-plugin-wayfinder';
import { defineConfig } from 'vite';

export default defineConfig({
    plugins: [
        // ...
        wayfinder({
            command: 'go run . wayfinder:generate',
            patterns: ['routes/**/*.go', 'handlers/**/*.go', 'models/**/*.go'],
            formVariants: true,
        }),
    ],
});
```

The plugin also runs the command once when Vite starts, for both `vite` and `vite build`.

<a name="actions"></a>
## Actions

Every exported handler that a route uses becomes an action. The action's file mirrors the handler's import path, and its name is the handler's name in camel case. For example, these routes:

```go
import (
	"go.laravel.com/config"
	"go.laravel.com/routing"

	"app/handlers/posts"
)

func Web(route *routing.Router, cfg *config.Config) {
	route.Get("/posts", posts.Index)
	route.Get("/posts/{post}", posts.Show)
}
```

generate `resources/js/actions/app/handlers/posts.ts`, which you may import like any other module:

```ts
import { index, show } from '@/actions/app/handlers/posts';

index(); // { url: '/posts', method: 'get' }
show(1); // { url: '/posts/1', method: 'get' }
show.url(1); // '/posts/1'
```

Dots in an import path become underscores, so a handler in `example.com/billing` is written to `actions/example_com/billing`. A method on a receiver gets a file named after its type: `(*Profile).Edit` in `app/handlers/settings` becomes the `edit` action in `actions/app/handlers/settings/Profile.ts`.

Each action also has a function for each HTTP method its route answers, such as `show.get()` and `show.head()`. When several routes use the same handler, the action becomes an object keyed by URI, as it does in PHP Wayfinder:

```ts
import { archive } from '@/actions/app/handlers/posts';

archive['/archive']();
archive['/archive/all']();
```

When two of those routes share a URI, their keys start with the HTTP verbs, such as `'post /archive'`. Function literals, redirects, and routes registered with `View`, `Inertia`, or `Handle` don't get actions, but you may still reach them by name.

<a name="named-routes"></a>
## Named routes

Every named route is written to the `routes` directory, grouped by the dots in its name:

```go
route.Get("/settings/profile", profile.Edit).Name("profile.edit")
route.Patch("/settings/profile", profile.Update).Name("profile.update")
```

```ts
import { edit, update } from '@/routes/profile';

edit.url(); // '/settings/profile'
update(); // { url: '/settings/profile', method: 'patch' }
```

Names that JavaScript reserves, such as `delete`, are exported with a `Method` suffix, as `deleteMethod`. They remain available as `delete` on the file's default export.

<a name="parameters-and-models"></a>
## Parameters and models

Route parameters become function arguments. You may pass them in order, as an array, or as an object:

```ts
import { show } from '@/routes/posts';

show(1);
show([1]);
show({ post: 1 });
```

You may leave out optional parameters such as `{year?}`, and wildcard parameters such as `{path...}` accept a value with slashes. A route on a domain such as `{team}.example.com` also takes the domain's parameters.

When a handler finds a model with `model.FromRoute` or `model.FromRouteBy`, Wayfinder reads the model from your source and types the parameter by the model's route key:

```go
func Show(r *web.Request) *web.Response {
	post, err := model.FromRoute[models.Post](r, "post")

	// ...
}
```

```ts
show({ id: 1 }); // { url: '/posts/1', method: 'get' }
show(post); // Any object with an `id` works.
```

The route key is the column passed to `FromRouteBy`. Otherwise, it's the string the model's [`RouteKeyName` method](models.md#finding-a-model-from-a-route) returns, or `id` when the model has no such method. A column in the URI, such as `{post:slug}`, takes precedence over both. Wayfinder also recognizes `FromRoute` and `FromRouteBy` calls on `model.Query` and `model.Related` builders.

<a name="query-strings"></a>
## Query strings

Every function accepts an options object as its last argument. You may set a query string with `query`, or merge with the current page's query string with `mergeQuery`:

```ts
index({ query: { page: 2 } }); // { url: '/posts?page=2', method: 'get' }
index.url({ mergeQuery: { sort: 'title' } });
```

<a name="forms"></a>
## Forms

When you generate with `--with-form`, or with `formVariants: true` in the Vite plugin, each function has a `.form` variant that returns the attributes of an HTML form. Forms send `PUT`, `PATCH`, and `DELETE` requests as a `POST` with a `_method` query parameter:

```tsx
import { update } from '@/routes/profile';

<form {...update.form()}>{/* ... */}</form>;
// action="/settings/profile?_method=PATCH" method="post"
```

<a name="differences-from-php-wayfinder"></a>
## Differences from PHP Wayfinder

For an equivalent route list, the `routes` and `wayfinder` directories match PHP Wayfinder's, apart from the `@see` comments. The other differences follow from Go:

- `@see` comments name the Go handler and its file and line, such as `app/handlers/posts.Show` and `handlers/posts/posts.go:12`.
- The `actions` directory follows Go import paths instead of PHP namespaces.
- Handlers outside your application's module, such as packages in `vendor`, `replace` directives, or other `go.work` modules, show `[unknown]:0` as their location.
- Laravel for Go has no URL defaults, so the generated `setUrlDefaults` and `addUrlDefault` helpers only apply the defaults you set in TypeScript.
- A route registered with `route.Match` that lists `HEAD` right after `GET` lists `head` last, because the router can't tell that `HEAD` apart from the one it adds.
