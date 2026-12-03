import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition } from './../../../../wayfinder'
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
* @see \App\Http\Controllers\InvokablePlusController::__invoke
* @see workbench/app/Http/Controllers/InvokablePlusController.php:7
* @route '/invokable-plus-controller'
*/
const InvokablePlusControllerForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: InvokablePlusController.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\InvokablePlusController::__invoke
* @see workbench/app/Http/Controllers/InvokablePlusController.php:7
* @route '/invokable-plus-controller'
*/
InvokablePlusControllerForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: InvokablePlusController.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\InvokablePlusController::__invoke
* @see workbench/app/Http/Controllers/InvokablePlusController.php:7
* @route '/invokable-plus-controller'
*/
InvokablePlusControllerForm.head = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: InvokablePlusController.url({
        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
            _method: 'HEAD',
            ...(options?.query ?? options?.mergeQuery ?? {}),
        }
    }),
    method: 'get',
})

InvokablePlusController.form = InvokablePlusControllerForm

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

/**
* @see \App\Http\Controllers\InvokablePlusController::store
* @see workbench/app/Http/Controllers/InvokablePlusController.php:12
* @route '/invokable-plus-controller'
*/
const storeForm = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: store.url(options),
    method: 'post',
})

/**
* @see \App\Http\Controllers\InvokablePlusController::store
* @see workbench/app/Http/Controllers/InvokablePlusController.php:12
* @route '/invokable-plus-controller'
*/
storeForm.post = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: store.url(options),
    method: 'post',
})

store.form = storeForm

InvokablePlusController.store = store

export default InvokablePlusController