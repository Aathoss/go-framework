import { queryParams, type RouteQueryOptions, type RouteDefinition } from './../../../../wayfinder'
/**
* @see \App\Http\Controllers\InvokablePlusController::__invoke
* @see workbench/app/Http/Controllers/InvokablePlusController.php:7
* @route '/invokable-plus-controller'
*/
const InvokablePlusController = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: InvokablePlusController.url(options),
    method: 'get',
})

InvokablePlusController.definition = {
    methods: ["get","head"],
    url: '/invokable-plus-controller',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\InvokablePlusController::__invoke
* @see workbench/app/Http/Controllers/InvokablePlusController.php:7
* @route '/invokable-plus-controller'
*/
InvokablePlusController.url = (options?: RouteQueryOptions) => {
    return InvokablePlusController.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\InvokablePlusController::__invoke
* @see workbench/app/Http/Controllers/InvokablePlusController.php:7
* @route '/invokable-plus-controller'
*/
InvokablePlusController.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: InvokablePlusController.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\InvokablePlusController::__invoke
* @see workbench/app/Http/Controllers/InvokablePlusController.php:7
* @route '/invokable-plus-controller'
*/
InvokablePlusController.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: InvokablePlusController.url(options),
    method: 'head',
})

/**
* @see \App\Http\Controllers\InvokablePlusController::store
* @see workbench/app/Http/Controllers/InvokablePlusController.php:12
* @route '/invokable-plus-controller'
*/
export const store = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: store.url(options),
    method: 'post',
})

store.definition = {
    methods: ["post"],
    url: '/invokable-plus-controller',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\InvokablePlusController::store
* @see workbench/app/Http/Controllers/InvokablePlusController.php:12
* @route '/invokable-plus-controller'
*/
store.url = (options?: RouteQueryOptions) => {
    return store.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\InvokablePlusController::store
* @see workbench/app/Http/Controllers/InvokablePlusController.php:12
* @route '/invokable-plus-controller'
*/
store.post = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: store.url(options),
    method: 'post',
})

InvokablePlusController.store = store

export default InvokablePlusController