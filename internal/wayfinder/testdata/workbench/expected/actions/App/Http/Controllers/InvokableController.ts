import { queryParams, type RouteQueryOptions, type RouteDefinition } from './../../../../wayfinder'
/**
* @see \App\Http\Controllers\InvokableController::__invoke
* @see workbench/app/Http/Controllers/InvokableController.php:7
* @route '/invokable-controller'
*/
const InvokableController = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: InvokableController.url(options),
    method: 'get',
})

InvokableController.definition = {
    methods: ["get","head"],
    url: '/invokable-controller',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\InvokableController::__invoke
* @see workbench/app/Http/Controllers/InvokableController.php:7
* @route '/invokable-controller'
*/
InvokableController.url = (options?: RouteQueryOptions) => {
    return InvokableController.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\InvokableController::__invoke
* @see workbench/app/Http/Controllers/InvokableController.php:7
* @route '/invokable-controller'
*/
InvokableController.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: InvokableController.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\InvokableController::__invoke
* @see workbench/app/Http/Controllers/InvokableController.php:7
* @route '/invokable-controller'
*/
InvokableController.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: InvokableController.url(options),
    method: 'head',
})

export default InvokableController