import { queryParams, type RouteQueryOptions, type RouteDefinition } from './../../wayfinder'
/**
* @see workbench/routes/web.php:28
* @route '/if'
*/
export const foo = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: foo.url(options),
    method: 'get',
})

foo.definition = {
    methods: ["get","head"],
    url: '/if',
} satisfies RouteDefinition<["get","head"]>

/**
* @see workbench/routes/web.php:28
* @route '/if'
*/
foo.url = (options?: RouteQueryOptions) => {
    return foo.definition.url + queryParams(options)
}

/**
* @see workbench/routes/web.php:28
* @route '/if'
*/
foo.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: foo.url(options),
    method: 'get',
})

/**
* @see workbench/routes/web.php:28
* @route '/if'
*/
foo.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: foo.url(options),
    method: 'head',
})

const index = {
    foo: Object.assign(foo, foo),
}

export default index