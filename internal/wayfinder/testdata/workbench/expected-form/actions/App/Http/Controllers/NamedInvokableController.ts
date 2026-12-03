import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition } from './../../../../wayfinder'
/**
* @see \App\Http\Controllers\NamedInvokableController::__invoke
* @see workbench/app/Http/Controllers/NamedInvokableController.php:7
* @route '/named-invokable-controller'
*/
const NamedInvokableController = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: NamedInvokableController.url(options),
    method: 'get',
})

NamedInvokableController.definition = {
    methods: ["get","head"],
    url: '/named-invokable-controller',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\NamedInvokableController::__invoke
* @see workbench/app/Http/Controllers/NamedInvokableController.php:7
* @route '/named-invokable-controller'
*/
NamedInvokableController.url = (options?: RouteQueryOptions) => {
    return NamedInvokableController.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\NamedInvokableController::__invoke
* @see workbench/app/Http/Controllers/NamedInvokableController.php:7
* @route '/named-invokable-controller'
*/
NamedInvokableController.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: NamedInvokableController.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\NamedInvokableController::__invoke
* @see workbench/app/Http/Controllers/NamedInvokableController.php:7
* @route '/named-invokable-controller'
*/
NamedInvokableController.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: NamedInvokableController.url(options),
    method: 'head',
})

/**
* @see \App\Http\Controllers\NamedInvokableController::__invoke
* @see workbench/app/Http/Controllers/NamedInvokableController.php:7
* @route '/named-invokable-controller'
*/
const NamedInvokableControllerForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: NamedInvokableController.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\NamedInvokableController::__invoke
* @see workbench/app/Http/Controllers/NamedInvokableController.php:7
* @route '/named-invokable-controller'
*/
NamedInvokableControllerForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: NamedInvokableController.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\NamedInvokableController::__invoke
* @see workbench/app/Http/Controllers/NamedInvokableController.php:7
* @route '/named-invokable-controller'
*/
NamedInvokableControllerForm.head = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: NamedInvokableController.url({
        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
            _method: 'HEAD',
            ...(options?.query ?? options?.mergeQuery ?? {}),
        }
    }),
    method: 'get',
})

NamedInvokableController.form = NamedInvokableControllerForm

export default NamedInvokableController