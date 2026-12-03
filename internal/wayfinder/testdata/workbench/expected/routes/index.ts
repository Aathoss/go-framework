import { queryParams, type RouteQueryOptions, type RouteDefinition, applyUrlDefaults, validateParameters } from './../wayfinder'
/**
* @see workbench/routes/web.php:52
* @route '/'
*/
export const home = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: home.url(options),
    method: 'get',
})

home.definition = {
    methods: ["get","head"],
    url: '/',
} satisfies RouteDefinition<["get","head"]>

/**
* @see workbench/routes/web.php:52
* @route '/'
*/
home.url = (options?: RouteQueryOptions) => {
    return home.definition.url + queryParams(options)
}

/**
* @see workbench/routes/web.php:52
* @route '/'
*/
home.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: home.url(options),
    method: 'get',
})

/**
* @see workbench/routes/web.php:52
* @route '/'
*/
home.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: home.url(options),
    method: 'head',
})

/**
* @see workbench/routes/web.php:30
* @route '/export/{report}/{export}'
*/
export const exportMethod = (args: { report: string | number, export: string | number } | [report: string | number, exportParam: string | number ], options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: exportMethod.url(args, options),
    method: 'get',
})

exportMethod.definition = {
    methods: ["get","head"],
    url: '/export/{report}/{export}',
} satisfies RouteDefinition<["get","head"]>

/**
* @see workbench/routes/web.php:30
* @route '/export/{report}/{export}'
*/
exportMethod.url = (args: { report: string | number, export: string | number } | [report: string | number, exportParam: string | number ], options?: RouteQueryOptions) => {
    if (Array.isArray(args)) {
        args = {
            report: args[0],
            export: args[1],
        }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
        report: args.report,
        export: args.export,
    }

    return exportMethod.definition.url
            .replace('{report}', parsedArgs.report.toString())
            .replace('{export}', parsedArgs.export.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see workbench/routes/web.php:30
* @route '/export/{report}/{export}'
*/
exportMethod.get = (args: { report: string | number, export: string | number } | [report: string | number, exportParam: string | number ], options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: exportMethod.url(args, options),
    method: 'get',
})

/**
* @see workbench/routes/web.php:30
* @route '/export/{report}/{export}'
*/
exportMethod.head = (args: { report: string | number, export: string | number } | [report: string | number, exportParam: string | number ], options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: exportMethod.url(args, options),
    method: 'head',
})

/**
* @see \App\Http\Controllers\NamedInvokableController::__invoke
* @see workbench/app/Http/Controllers/NamedInvokableController.php:7
* @route '/named-invokable-controller'
*/
export const invokable = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: invokable.url(options),
    method: 'get',
})

invokable.definition = {
    methods: ["get","head"],
    url: '/named-invokable-controller',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\NamedInvokableController::__invoke
* @see workbench/app/Http/Controllers/NamedInvokableController.php:7
* @route '/named-invokable-controller'
*/
invokable.url = (options?: RouteQueryOptions) => {
    return invokable.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\NamedInvokableController::__invoke
* @see workbench/app/Http/Controllers/NamedInvokableController.php:7
* @route '/named-invokable-controller'
*/
invokable.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: invokable.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\NamedInvokableController::__invoke
* @see workbench/app/Http/Controllers/NamedInvokableController.php:7
* @route '/named-invokable-controller'
*/
invokable.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: invokable.url(options),
    method: 'head',
})

/**
* @see workbench/routes/web.php:44
* @route '/dashboard'
*/
export const dashboard = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: dashboard.url(options),
    method: 'get',
})

dashboard.definition = {
    methods: ["get","head"],
    url: '/dashboard',
} satisfies RouteDefinition<["get","head"]>

/**
* @see workbench/routes/web.php:44
* @route '/dashboard'
*/
dashboard.url = (options?: RouteQueryOptions) => {
    return dashboard.definition.url + queryParams(options)
}

/**
* @see workbench/routes/web.php:44
* @route '/dashboard'
*/
dashboard.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: dashboard.url(options),
    method: 'get',
})

/**
* @see workbench/routes/web.php:44
* @route '/dashboard'
*/
dashboard.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: dashboard.url(options),
    method: 'head',
})

/**
* @see workbench/routes/web.php:48
* @route '/invalid-js-name'
*/
export const invalid_js_name = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: invalid_js_name.url(options),
    method: 'get',
})

invalid_js_name.definition = {
    methods: ["get","head"],
    url: '/invalid-js-name',
} satisfies RouteDefinition<["get","head"]>

/**
* @see workbench/routes/web.php:48
* @route '/invalid-js-name'
*/
invalid_js_name.url = (options?: RouteQueryOptions) => {
    return invalid_js_name.definition.url + queryParams(options)
}

/**
* @see workbench/routes/web.php:48
* @route '/invalid-js-name'
*/
invalid_js_name.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: invalid_js_name.url(options),
    method: 'get',
})

/**
* @see workbench/routes/web.php:48
* @route '/invalid-js-name'
*/
invalid_js_name.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: invalid_js_name.url(options),
    method: 'head',
})

/**
* @see \App\Http\Controllers\OptionalController::optional
* @see workbench/app/Http/Controllers/OptionalController.php:7
* @route '/optional/{parameter?}'
*/
export const optional = (args?: { parameter?: string | number } | [parameter: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: optional.url(args, options),
    method: 'post',
})

optional.definition = {
    methods: ["post"],
    url: '/optional/{parameter?}',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\OptionalController::optional
* @see workbench/app/Http/Controllers/OptionalController.php:7
* @route '/optional/{parameter?}'
*/
optional.url = (args?: { parameter?: string | number } | [parameter: string | number ] | string | number, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { parameter: args }
    }

    if (Array.isArray(args)) {
        args = {
            parameter: args[0],
        }
    }

    args = applyUrlDefaults(args)

    validateParameters(args, [
        "parameter",
    ])

    const parsedArgs = {
        parameter: args?.parameter,
    }

    return optional.definition.url
            .replace('{parameter?}', parsedArgs.parameter?.toString() ?? '')
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\OptionalController::optional
* @see workbench/app/Http/Controllers/OptionalController.php:7
* @route '/optional/{parameter?}'
*/
optional.post = (args?: { parameter?: string | number } | [parameter: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: optional.url(args, options),
    method: 'post',
})

