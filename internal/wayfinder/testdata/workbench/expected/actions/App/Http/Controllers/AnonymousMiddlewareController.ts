import { queryParams, type RouteQueryOptions, type RouteDefinition } from './../../../../wayfinder'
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

const AnonymousMiddlewareController = { show }

export default AnonymousMiddlewareController