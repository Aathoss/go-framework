import { queryParams, type RouteQueryOptions, type RouteDefinition } from './../../../../../wayfinder'
/**
* @see \App\Http\Controllers\Nested\NestedController::nested
* @see workbench/app/Http/Controllers/Nested/NestedController.php:0
* @route '/nested/controller'
*/
export const nested = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: nested.url(options),
    method: 'get',
})

nested.definition = {
    methods: ["get","head"],
    url: '/nested/controller',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Nested\NestedController::nested
* @see workbench/app/Http/Controllers/Nested/NestedController.php:0
* @route '/nested/controller'
*/
nested.url = (options?: RouteQueryOptions) => {
    return nested.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Nested\NestedController::nested
* @see workbench/app/Http/Controllers/Nested/NestedController.php:0
* @route '/nested/controller'
*/
nested.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: nested.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\Nested\NestedController::nested
* @see workbench/app/Http/Controllers/Nested/NestedController.php:0
* @route '/nested/controller'
*/
nested.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: nested.url(options),
    method: 'head',
})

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
* @see \App\Http\Controllers\Nested\NestedController::grandchild
* @see workbench/app/Http/Controllers/Nested/NestedController.php:0
* @route '/nested/controller/child/grandchild'
*/
export const grandchild = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: grandchild.url(options),
    method: 'get',
})

grandchild.definition = {
    methods: ["get","head"],
    url: '/nested/controller/child/grandchild',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Nested\NestedController::grandchild
* @see workbench/app/Http/Controllers/Nested/NestedController.php:0
* @route '/nested/controller/child/grandchild'
*/
grandchild.url = (options?: RouteQueryOptions) => {
    return grandchild.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Nested\NestedController::grandchild
* @see workbench/app/Http/Controllers/Nested/NestedController.php:0
* @route '/nested/controller/child/grandchild'
*/
grandchild.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: grandchild.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\Nested\NestedController::grandchild
* @see workbench/app/Http/Controllers/Nested/NestedController.php:0
* @route '/nested/controller/child/grandchild'
*/
grandchild.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: grandchild.url(options),
    method: 'head',
})

const NestedController = { nested, child, grandchild }

export default NestedController