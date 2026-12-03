import { queryParams, type RouteQueryOptions, type RouteDefinition } from './../../../wayfinder'
/**
* @see workbench/routes/web.php:113
* @route '/photos/window'
*/
export const window = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: window.url(options),
    method: 'get',
})

window.definition = {
    methods: ["get","head"],
    url: '/photos/window',
} satisfies RouteDefinition<["get","head"]>

/**
* @see workbench/routes/web.php:113
* @route '/photos/window'
*/
window.url = (options?: RouteQueryOptions) => {
    return window.definition.url + queryParams(options)
}

/**
* @see workbench/routes/web.php:113
* @route '/photos/window'
*/
window.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: window.url(options),
    method: 'get',
})

/**
* @see workbench/routes/web.php:113
* @route '/photos/window'
*/
window.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: window.url(options),
    method: 'head',
})

const index = {
    window: Object.assign(window, window),
}

export default index