import { queryParams, type RouteQueryOptions, type RouteDefinition } from './../../../wayfinder'
/**
* @see workbench/routes/web.php:26
* @route '/rs'
*/
export const show = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: show.url(options),
    method: 'get',
})

show.definition = {
    methods: ["get","head"],
    url: '/rs',
} satisfies RouteDefinition<["get","head"]>

/**
* @see workbench/routes/web.php:26
* @route '/rs'
*/
show.url = (options?: RouteQueryOptions) => {
    return show.definition.url + queryParams(options)
}

/**
* @see workbench/routes/web.php:26
* @route '/rs'
*/
show.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: show.url(options),
    method: 'get',
})

/**
* @see workbench/routes/web.php:26
* @route '/rs'
*/
show.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: show.url(options),
    method: 'head',
})

const index = {
    show: Object.assign(show, show),
}

export default index