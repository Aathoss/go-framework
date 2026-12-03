import { queryParams, type RouteQueryOptions, type RouteDefinition } from './../../wayfinder'
import a from './a'
/**
* @see workbench/routes/web.php:42
* @route '/zc'
*/
export const c = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: c.url(options),
    method: 'get',
})

c.definition = {
    methods: ["get","head"],
    url: '/zc',
} satisfies RouteDefinition<["get","head"]>

/**
* @see workbench/routes/web.php:42
* @route '/zc'
*/
c.url = (options?: RouteQueryOptions) => {
    return c.definition.url + queryParams(options)
}

/**
* @see workbench/routes/web.php:42
* @route '/zc'
*/
c.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: c.url(options),
    method: 'get',
})

/**
* @see workbench/routes/web.php:42
* @route '/zc'
*/
c.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: c.url(options),
    method: 'head',
})

const method0 = {
    a: Object.assign(a, a),
    c: Object.assign(c, c),
}

export default method0