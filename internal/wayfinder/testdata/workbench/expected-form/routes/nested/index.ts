import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition } from './../../wayfinder'
import childA5ec86 from './child'
/**
* @see \App\Http\Controllers\Nested\NestedController::child
* @see workbench/app/Http/Controllers/Nested/NestedController.php:0
* @route '/nested/controller/child'
*/
export const child = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: child.url(options),
    method: 'get',
})

child.definition = {
    methods: ["get","head"],
    url: '/nested/controller/child',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Nested\NestedController::child
* @see workbench/app/Http/Controllers/Nested/NestedController.php:0
* @route '/nested/controller/child'
*/
child.url = (options?: RouteQueryOptions) => {
    return child.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Nested\NestedController::child
* @see workbench/app/Http/Controllers/Nested/NestedController.php:0
* @route '/nested/controller/child'
*/
child.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: child.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\Nested\NestedController::child
* @see workbench/app/Http/Controllers/Nested/NestedController.php:0
* @route '/nested/controller/child'
*/
child.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: child.url(options),
    method: 'head',
})

/**
* @see \App\Http\Controllers\Nested\NestedController::child
* @see workbench/app/Http/Controllers/Nested/NestedController.php:0
* @route '/nested/controller/child'
*/
const childForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: child.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\Nested\NestedController::child
* @see workbench/app/Http/Controllers/Nested/NestedController.php:0
* @route '/nested/controller/child'
*/
childForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: child.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\Nested\NestedController::child
* @see workbench/app/Http/Controllers/Nested/NestedController.php:0
* @route '/nested/controller/child'
*/
childForm.head = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: child.url({
        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
            _method: 'HEAD',
            ...(options?.query ?? options?.mergeQuery ?? {}),
        }
    }),
    method: 'get',
})

child.form = childForm

const nested = {
    child: Object.assign(child, childA5ec86),
}

export default nested