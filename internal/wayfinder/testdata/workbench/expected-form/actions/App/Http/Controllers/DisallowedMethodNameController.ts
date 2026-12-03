import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition } from './../../../../wayfinder'
/**
* @see \App\Http\Controllers\DisallowedMethodNameController::deleteMethod
* @see workbench/app/Http/Controllers/DisallowedMethodNameController.php:7
* @route '/disallowed/delete'
*/
export const deleteMethod = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: deleteMethod.url(options),
    method: 'get',
})

deleteMethod.definition = {
    methods: ["get","head"],
    url: '/disallowed/delete',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\DisallowedMethodNameController::deleteMethod
* @see workbench/app/Http/Controllers/DisallowedMethodNameController.php:7
* @route '/disallowed/delete'
*/
deleteMethod.url = (options?: RouteQueryOptions) => {
    return deleteMethod.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\DisallowedMethodNameController::deleteMethod
* @see workbench/app/Http/Controllers/DisallowedMethodNameController.php:7
* @route '/disallowed/delete'
*/
deleteMethod.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: deleteMethod.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\DisallowedMethodNameController::deleteMethod
* @see workbench/app/Http/Controllers/DisallowedMethodNameController.php:7
* @route '/disallowed/delete'
*/
deleteMethod.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: deleteMethod.url(options),
    method: 'head',
})

/**
* @see \App\Http\Controllers\DisallowedMethodNameController::deleteMethod
* @see workbench/app/Http/Controllers/DisallowedMethodNameController.php:7
* @route '/disallowed/delete'
*/
const deleteMethodForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: deleteMethod.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\DisallowedMethodNameController::deleteMethod
* @see workbench/app/Http/Controllers/DisallowedMethodNameController.php:7
* @route '/disallowed/delete'
*/
deleteMethodForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: deleteMethod.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\DisallowedMethodNameController::deleteMethod
* @see workbench/app/Http/Controllers/DisallowedMethodNameController.php:7
* @route '/disallowed/delete'
*/
deleteMethodForm.head = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: deleteMethod.url({
        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
            _method: 'HEAD',
            ...(options?.query ?? options?.mergeQuery ?? {}),
        }
    }),
    method: 'get',
})

deleteMethod.form = deleteMethodForm

/**
* @see \App\Http\Controllers\DisallowedMethodNameController::method404
* @see workbench/app/Http/Controllers/DisallowedMethodNameController.php:0
* @route '/disallowed/404'
*/
export const method404 = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: method404.url(options),
    method: 'get',
})

method404.definition = {
    methods: ["get","head"],
    url: '/disallowed/404',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\DisallowedMethodNameController::method404
* @see workbench/app/Http/Controllers/DisallowedMethodNameController.php:0
* @route '/disallowed/404'
*/
method404.url = (options?: RouteQueryOptions) => {
    return method404.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\DisallowedMethodNameController::method404
* @see workbench/app/Http/Controllers/DisallowedMethodNameController.php:0
* @route '/disallowed/404'
*/
method404.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: method404.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\DisallowedMethodNameController::method404
* @see workbench/app/Http/Controllers/DisallowedMethodNameController.php:0
* @route '/disallowed/404'
*/
method404.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: method404.url(options),
    method: 'head',
})

/**
* @see \App\Http\Controllers\DisallowedMethodNameController::method404
* @see workbench/app/Http/Controllers/DisallowedMethodNameController.php:0
* @route '/disallowed/404'
*/
const method404Form = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: method404.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\DisallowedMethodNameController::method404
* @see workbench/app/Http/Controllers/DisallowedMethodNameController.php:0
* @route '/disallowed/404'
*/
method404Form.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: method404.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\DisallowedMethodNameController::method404
* @see workbench/app/Http/Controllers/DisallowedMethodNameController.php:0
* @route '/disallowed/404'
*/
method404Form.head = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: method404.url({
        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
            _method: 'HEAD',
            ...(options?.query ?? options?.mergeQuery ?? {}),
        }
    }),
    method: 'get',
})

method404.form = method404Form

/**
* @see \App\Http\Controllers\DisallowedMethodNameController::method2fa
* @see workbench/app/Http/Controllers/DisallowedMethodNameController.php:0
* @route '/disallowed/2fa'
*/
export const method2fa = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: method2fa.url(options),
    method: 'get',
})

method2fa.definition = {
    methods: ["get","head"],
    url: '/disallowed/2fa',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\DisallowedMethodNameController::method2fa
* @see workbench/app/Http/Controllers/DisallowedMethodNameController.php:0
* @route '/disallowed/2fa'
*/
method2fa.url = (options?: RouteQueryOptions) => {
    return method2fa.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\DisallowedMethodNameController::method2fa
* @see workbench/app/Http/Controllers/DisallowedMethodNameController.php:0
* @route '/disallowed/2fa'
*/
method2fa.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: method2fa.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\DisallowedMethodNameController::method2fa
* @see workbench/app/Http/Controllers/DisallowedMethodNameController.php:0
* @route '/disallowed/2fa'
*/
method2fa.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: method2fa.url(options),
    method: 'head',
})

/**
* @see \App\Http\Controllers\DisallowedMethodNameController::method2fa
* @see workbench/app/Http/Controllers/DisallowedMethodNameController.php:0
* @route '/disallowed/2fa'
*/
const method2faForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: method2fa.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\DisallowedMethodNameController::method2fa
* @see workbench/app/Http/Controllers/DisallowedMethodNameController.php:0
* @route '/disallowed/2fa'
*/
method2faForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: method2fa.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\DisallowedMethodNameController::method2fa
* @see workbench/app/Http/Controllers/DisallowedMethodNameController.php:0
* @route '/disallowed/2fa'
*/
method2faForm.head = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: method2fa.url({
        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
            _method: 'HEAD',
            ...(options?.query ?? options?.mergeQuery ?? {}),
        }
    }),
    method: 'get',
})

method2fa.form = method2faForm

/**
* @see \App\Http\Controllers\DisallowedMethodNameController::defaultMethod
* @see workbench/app/Http/Controllers/DisallowedMethodNameController.php:0
* @route '/disallowed/default'
*/
export const defaultMethod = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: defaultMethod.url(options),
    method: 'get',
})

defaultMethod.definition = {
    methods: ["get","head"],
    url: '/disallowed/default',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\DisallowedMethodNameController::defaultMethod
* @see workbench/app/Http/Controllers/DisallowedMethodNameController.php:0
* @route '/disallowed/default'
*/
defaultMethod.url = (options?: RouteQueryOptions) => {
    return defaultMethod.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\DisallowedMethodNameController::defaultMethod
* @see workbench/app/Http/Controllers/DisallowedMethodNameController.php:0
* @route '/disallowed/default'
*/
defaultMethod.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: defaultMethod.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\DisallowedMethodNameController::defaultMethod
* @see workbench/app/Http/Controllers/DisallowedMethodNameController.php:0
* @route '/disallowed/default'
*/
defaultMethod.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: defaultMethod.url(options),
    method: 'head',
})

/**
* @see \App\Http\Controllers\DisallowedMethodNameController::defaultMethod
* @see workbench/app/Http/Controllers/DisallowedMethodNameController.php:0
* @route '/disallowed/default'
*/
const defaultMethodForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: defaultMethod.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\DisallowedMethodNameController::defaultMethod
* @see workbench/app/Http/Controllers/DisallowedMethodNameController.php:0
* @route '/disallowed/default'
*/
defaultMethodForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: defaultMethod.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\DisallowedMethodNameController::defaultMethod
* @see workbench/app/Http/Controllers/DisallowedMethodNameController.php:0
* @route '/disallowed/default'
*/
defaultMethodForm.head = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: defaultMethod.url({
        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
            _method: 'HEAD',
            ...(options?.query ?? options?.mergeQuery ?? {}),
        }
    }),
    method: 'get',
})

defaultMethod.form = defaultMethodForm

const DisallowedMethodNameController = { deleteMethod, method404, method2fa, defaultMethod, delete: deleteMethod, 404: method404, "2fa": method2fa, default: defaultMethod }

export default DisallowedMethodNameController