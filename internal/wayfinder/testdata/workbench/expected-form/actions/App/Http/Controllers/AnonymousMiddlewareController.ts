import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition } from './../../../../wayfinder'
/**
* @see \App\Http\Controllers\AnonymousMiddlewareController::show
* @see workbench/app/Http/Controllers/AnonymousMiddlewareController.php:16
* @route '/anonymous-middleware'
*/
export const show = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: show.url(options),
    method: 'get',
})

show.definition = {
    methods: ["get","head"],
    url: '/anonymous-middleware',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\AnonymousMiddlewareController::show
* @see workbench/app/Http/Controllers/AnonymousMiddlewareController.php:16
* @route '/anonymous-middleware'
*/
show.url = (options?: RouteQueryOptions) => {
    return show.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\AnonymousMiddlewareController::show
* @see workbench/app/Http/Controllers/AnonymousMiddlewareController.php:16
* @route '/anonymous-middleware'
*/
show.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: show.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\AnonymousMiddlewareController::show
* @see workbench/app/Http/Controllers/AnonymousMiddlewareController.php:16
* @route '/anonymous-middleware'
*/
show.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: show.url(options),
    method: 'head',
})

/**
* @see \App\Http\Controllers\AnonymousMiddlewareController::show
* @see workbench/app/Http/Controllers/AnonymousMiddlewareController.php:16
* @route '/anonymous-middleware'
*/
const showForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: show.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\AnonymousMiddlewareController::show
* @see workbench/app/Http/Controllers/AnonymousMiddlewareController.php:16
* @route '/anonymous-middleware'
*/
showForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: show.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\AnonymousMiddlewareController::show
* @see workbench/app/Http/Controllers/AnonymousMiddlewareController.php:16
* @route '/anonymous-middleware'
*/
showForm.head = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: show.url({
        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
            _method: 'HEAD',
            ...(options?.query ?? options?.mergeQuery ?? {}),
        }
    }),
    method: 'get',
})

show.form = showForm

const AnonymousMiddlewareController = { show }

export default AnonymousMiddlewareController