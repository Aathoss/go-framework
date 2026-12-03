import { queryParams, type RouteQueryOptions, type RouteDefinition } from './../../../wayfinder'
/**
* @see workbench/routes/web.php:41
* @route '/zab'
*/
export const b = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: b.url(options),
    method: 'get',
})

b.definition = {
    methods: ["get","head"],
    url: '/zab',
} satisfies RouteDefinition<["get","head"]>

/**
* @see workbench/routes/web.php:41
* @route '/zab'
*/
b.url = (options?: RouteQueryOptions) => {
    return b.definition.url + queryParams(options)
}

/**
* @see workbench/routes/web.php:41
* @route '/zab'
*/
b.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: b.url(options),
    method: 'get',
})

/**
* @see workbench/routes/web.php:41
* @route '/zab'
*/
b.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: b.url(options),
    method: 'head',
})

const a = {
    b: Object.assign(b, b),
}

export default a