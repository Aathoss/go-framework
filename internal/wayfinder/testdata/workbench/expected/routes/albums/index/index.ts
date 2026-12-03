import { queryParams, type RouteQueryOptions, type RouteDefinition } from './../../../wayfinder'
/**
* @see workbench/routes/web.php:115
* @route '/albums/recent'
*/
export const recent = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: recent.url(options),
    method: 'get',
})

recent.definition = {
    methods: ["get","head"],
    url: '/albums/recent',
} satisfies RouteDefinition<["get","head"]>

/**
* @see workbench/routes/web.php:115
* @route '/albums/recent'
*/
recent.url = (options?: RouteQueryOptions) => {
    return recent.definition.url + queryParams(options)
}

/**
* @see workbench/routes/web.php:115
* @route '/albums/recent'
*/
recent.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: recent.url(options),
    method: 'get',
})

/**
* @see workbench/routes/web.php:115
* @route '/albums/recent'
*/
recent.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: recent.url(options),
    method: 'head',
})

const index = {
    recent: Object.assign(recent, recent),
}

export default index