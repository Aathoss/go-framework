import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition } from './../../wayfinder'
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

const disallowed = {
    404: Object.assign(method404, method404),
}

export default disallowed