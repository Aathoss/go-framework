import { queryParams, type RouteQueryOptions, type RouteDefinition } from './../../../../wayfinder'
/**
* @see workbench/routes/web.php:14
* @route '/w00a'
*/
export const a = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: a.url(options),
    method: 'get',
})

a.definition = {
    methods: ["get","head"],
    url: '/w00a',
} satisfies RouteDefinition<["get","head"]>

/**
* @see workbench/routes/web.php:14
* @route '/w00a'
*/
a.url = (options?: RouteQueryOptions) => {
    return a.definition.url + queryParams(options)
}

/**
* @see workbench/routes/web.php:14
* @route '/w00a'
*/
a.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: a.url(options),
    method: 'get',
})

/**
* @see workbench/routes/web.php:14
* @route '/w00a'
*/
a.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: a.url(options),
    method: 'head',
})

