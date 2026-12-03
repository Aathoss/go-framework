import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition, applyUrlDefaults } from './../../../../wayfinder'
/**
* @see \App\Http\Controllers\SharedUriController::__invoke
* @see workbench/app/Http/Controllers/SharedUriController.php:7
* @route '/shared-uri/{name}'
*/
const SharedUriController0f9ba78a49d9fda7a278250956d5264c = (args: { name: string | number } | [name: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: SharedUriController0f9ba78a49d9fda7a278250956d5264c.url(args, options),
    method: 'get',
})

SharedUriController0f9ba78a49d9fda7a278250956d5264c.definition = {
    methods: ["get","head"],
    url: '/shared-uri/{name}',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\SharedUriController::__invoke
* @see workbench/app/Http/Controllers/SharedUriController.php:7
* @route '/shared-uri/{name}'
*/
SharedUriController0f9ba78a49d9fda7a278250956d5264c.url = (args: { name: string | number } | [name: string | number ] | string | number, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { name: args }
    }

    if (Array.isArray(args)) {
        args = {
            name: args[0],
        }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
        name: args.name,
    }

    return SharedUriController0f9ba78a49d9fda7a278250956d5264c.definition.url
            .replace('{name}', parsedArgs.name.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\SharedUriController::__invoke
* @see workbench/app/Http/Controllers/SharedUriController.php:7
* @route '/shared-uri/{name}'
*/
SharedUriController0f9ba78a49d9fda7a278250956d5264c.get = (args: { name: string | number } | [name: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: SharedUriController0f9ba78a49d9fda7a278250956d5264c.url(args, options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\SharedUriController::__invoke
* @see workbench/app/Http/Controllers/SharedUriController.php:7
* @route '/shared-uri/{name}'
*/
SharedUriController0f9ba78a49d9fda7a278250956d5264c.head = (args: { name: string | number } | [name: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: SharedUriController0f9ba78a49d9fda7a278250956d5264c.url(args, options),
    method: 'head',
})

/**
* @see \App\Http\Controllers\SharedUriController::__invoke
* @see workbench/app/Http/Controllers/SharedUriController.php:7
* @route '/shared-uri/{name}'
*/
const SharedUriController0f9ba78a49d9fda7a278250956d5264cForm = (args: { name: string | number } | [name: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: SharedUriController0f9ba78a49d9fda7a278250956d5264c.url(args, options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\SharedUriController::__invoke
* @see workbench/app/Http/Controllers/SharedUriController.php:7
* @route '/shared-uri/{name}'
*/
SharedUriController0f9ba78a49d9fda7a278250956d5264cForm.get = (args: { name: string | number } | [name: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: SharedUriController0f9ba78a49d9fda7a278250956d5264c.url(args, options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\SharedUriController::__invoke
* @see workbench/app/Http/Controllers/SharedUriController.php:7
* @route '/shared-uri/{name}'
*/
SharedUriController0f9ba78a49d9fda7a278250956d5264cForm.head = (args: { name: string | number } | [name: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: SharedUriController0f9ba78a49d9fda7a278250956d5264c.url(args, {
        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
            _method: 'HEAD',
            ...(options?.query ?? options?.mergeQuery ?? {}),
        }
    }),
    method: 'get',
})

SharedUriController0f9ba78a49d9fda7a278250956d5264c.form = SharedUriController0f9ba78a49d9fda7a278250956d5264cForm
/**
* @see \App\Http\Controllers\SharedUriController::__invoke
* @see workbench/app/Http/Controllers/SharedUriController.php:7
* @route '/shared-uri/{name}'
*/
const SharedUriControllerbc1551a2acafca59670c7e01d0004ba7 = (args: { name: string | number } | [name: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: SharedUriControllerbc1551a2acafca59670c7e01d0004ba7.url(args, options),
    method: 'post',
})

SharedUriControllerbc1551a2acafca59670c7e01d0004ba7.definition = {
    methods: ["post"],
    url: '/shared-uri/{name}',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\SharedUriController::__invoke
* @see workbench/app/Http/Controllers/SharedUriController.php:7
* @route '/shared-uri/{name}'
*/
SharedUriControllerbc1551a2acafca59670c7e01d0004ba7.url = (args: { name: string | number } | [name: string | number ] | string | number, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { name: args }
    }

    if (Array.isArray(args)) {
        args = {
            name: args[0],
        }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
        name: args.name,
    }

    return SharedUriControllerbc1551a2acafca59670c7e01d0004ba7.definition.url
            .replace('{name}', parsedArgs.name.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\SharedUriController::__invoke
* @see workbench/app/Http/Controllers/SharedUriController.php:7
* @route '/shared-uri/{name}'
*/
SharedUriControllerbc1551a2acafca59670c7e01d0004ba7.post = (args: { name: string | number } | [name: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: SharedUriControllerbc1551a2acafca59670c7e01d0004ba7.url(args, options),
    method: 'post',
})

/**
* @see \App\Http\Controllers\SharedUriController::__invoke
* @see workbench/app/Http/Controllers/SharedUriController.php:7
* @route '/shared-uri/{name}'
*/
const SharedUriControllerbc1551a2acafca59670c7e01d0004ba7Form = (args: { name: string | number } | [name: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: SharedUriControllerbc1551a2acafca59670c7e01d0004ba7.url(args, options),
    method: 'post',
})

/**
* @see \App\Http\Controllers\SharedUriController::__invoke
* @see workbench/app/Http/Controllers/SharedUriController.php:7
* @route '/shared-uri/{name}'
*/
SharedUriControllerbc1551a2acafca59670c7e01d0004ba7Form.post = (args: { name: string | number } | [name: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: SharedUriControllerbc1551a2acafca59670c7e01d0004ba7.url(args, options),
    method: 'post',
})

SharedUriControllerbc1551a2acafca59670c7e01d0004ba7.form = SharedUriControllerbc1551a2acafca59670c7e01d0004ba7Form
/**
* @see \App\Http\Controllers\SharedUriController::__invoke
* @see workbench/app/Http/Controllers/SharedUriController.php:7
* @route '/shared-uri/{name}'
*/
const SharedUriControllerf9accfd60f1e67a7d17c1b925646f5e5 = (args: { name: string | number } | [name: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'put'> => ({
    url: SharedUriControllerf9accfd60f1e67a7d17c1b925646f5e5.url(args, options),
    method: 'put',
})

SharedUriControllerf9accfd60f1e67a7d17c1b925646f5e5.definition = {
    methods: ["put","patch"],
    url: '/shared-uri/{name}',
} satisfies RouteDefinition<["put","patch"]>

/**
* @see \App\Http\Controllers\SharedUriController::__invoke
* @see workbench/app/Http/Controllers/SharedUriController.php:7
* @route '/shared-uri/{name}'
*/
SharedUriControllerf9accfd60f1e67a7d17c1b925646f5e5.url = (args: { name: string | number } | [name: string | number ] | string | number, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { name: args }
    }

    if (Array.isArray(args)) {
        args = {
            name: args[0],
        }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
        name: args.name,
    }

    return SharedUriControllerf9accfd60f1e67a7d17c1b925646f5e5.definition.url
            .replace('{name}', parsedArgs.name.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\SharedUriController::__invoke
* @see workbench/app/Http/Controllers/SharedUriController.php:7
* @route '/shared-uri/{name}'
*/
SharedUriControllerf9accfd60f1e67a7d17c1b925646f5e5.put = (args: { name: string | number } | [name: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'put'> => ({
    url: SharedUriControllerf9accfd60f1e67a7d17c1b925646f5e5.url(args, options),
    method: 'put',
})

/**
* @see \App\Http\Controllers\SharedUriController::__invoke
* @see workbench/app/Http/Controllers/SharedUriController.php:7
* @route '/shared-uri/{name}'
*/
SharedUriControllerf9accfd60f1e67a7d17c1b925646f5e5.patch = (args: { name: string | number } | [name: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'patch'> => ({
    url: SharedUriControllerf9accfd60f1e67a7d17c1b925646f5e5.url(args, options),
    method: 'patch',
})

/**
* @see \App\Http\Controllers\SharedUriController::__invoke
* @see workbench/app/Http/Controllers/SharedUriController.php:7
* @route '/shared-uri/{name}'
*/
const SharedUriControllerf9accfd60f1e67a7d17c1b925646f5e5Form = (args: { name: string | number } | [name: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: SharedUriControllerf9accfd60f1e67a7d17c1b925646f5e5.url(args, {
        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
            _method: 'PUT',
            ...(options?.query ?? options?.mergeQuery ?? {}),
        }
    }),
    method: 'post',
})

/**
* @see \App\Http\Controllers\SharedUriController::__invoke
* @see workbench/app/Http/Controllers/SharedUriController.php:7
* @route '/shared-uri/{name}'
*/
SharedUriControllerf9accfd60f1e67a7d17c1b925646f5e5Form.put = (args: { name: string | number } | [name: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: SharedUriControllerf9accfd60f1e67a7d17c1b925646f5e5.url(args, {
        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
            _method: 'PUT',
            ...(options?.query ?? options?.mergeQuery ?? {}),
        }
    }),
    method: 'post',
})

/**
* @see \App\Http\Controllers\SharedUriController::__invoke
* @see workbench/app/Http/Controllers/SharedUriController.php:7
* @route '/shared-uri/{name}'
*/
SharedUriControllerf9accfd60f1e67a7d17c1b925646f5e5Form.patch = (args: { name: string | number } | [name: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: SharedUriControllerf9accfd60f1e67a7d17c1b925646f5e5.url(args, {
        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
            _method: 'PATCH',
            ...(options?.query ?? options?.mergeQuery ?? {}),
        }
    }),
    method: 'post',
})

SharedUriControllerf9accfd60f1e67a7d17c1b925646f5e5.form = SharedUriControllerf9accfd60f1e67a7d17c1b925646f5e5Form

/**
* Multiple routes resolve to \App\Http\Controllers\SharedUriController::SharedUriController, so this export is a
* dictionary keyed by URI rather than a callable, with the verbs prefixed where two routes share a URI.
* Call a specific route with `SharedUriController['<key>'](...)`, or import the route by name from your
* generated `routes/` directory.
*/
const SharedUriController = {
    'get /shared-uri/{name}': SharedUriController0f9ba78a49d9fda7a278250956d5264c,
    'post /shared-uri/{name}': SharedUriControllerbc1551a2acafca59670c7e01d0004ba7,
    'put|patch /shared-uri/{name}': SharedUriControllerf9accfd60f1e67a7d17c1b925646f5e5,
}

export default SharedUriController