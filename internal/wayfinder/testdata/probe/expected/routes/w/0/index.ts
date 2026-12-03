import { queryParams, type RouteQueryOptions, type RouteDefinition } from './../../../wayfinder'
/**
* @see workbench/routes/web.php:15
* @route '/w0y'
*/
export const y = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: y.url(options),
    method: 'get',
})

y.definition = {
    methods: ["get","head"],
    url: '/w0y',
} satisfies RouteDefinition<["get","head"]>

/**
* @see workbench/routes/web.php:15
* @route '/w0y'
*/
y.url = (options?: RouteQueryOptions) => {
    return y.definition.url + queryParams(options)
}

/**
* @see workbench/routes/web.php:15
* @route '/w0y'
*/
y.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: y.url(options),
    method: 'get',
})

/**
* @see workbench/routes/web.php:15
* @route '/w0y'
*/
y.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: y.url(options),
    method: 'head',
})

