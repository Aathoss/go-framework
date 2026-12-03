import { queryParams, type RouteQueryOptions, type RouteDefinition } from './../../../wayfinder'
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

const child = {
    grandchild: Object.assign(grandchild, grandchild),
}

export default child