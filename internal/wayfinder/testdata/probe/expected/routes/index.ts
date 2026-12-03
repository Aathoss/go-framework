import { queryParams, type RouteQueryOptions, type RouteDefinition } from './../wayfinder'
/**
* @see workbench/routes/web.php:27
* @route '/i'
*/
export const index = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
})

index.definition = {
    methods: ["get","head"],
    url: '/i',
} satisfies RouteDefinition<["get","head"]>

/**
* @see workbench/routes/web.php:27
* @route '/i'
*/
index.url = (options?: RouteQueryOptions) => {
    return index.definition.url + queryParams(options)
}

/**
* @see workbench/routes/web.php:27
* @route '/i'
*/
index.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
})

/**
* @see workbench/routes/web.php:27
* @route '/i'
*/
index.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: index.url(options),
    method: 'head',
})

