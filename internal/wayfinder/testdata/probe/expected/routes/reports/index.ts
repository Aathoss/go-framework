import { queryParams, type RouteQueryOptions, type RouteDefinition } from './../../wayfinder'
import index801d9f from './index/index'
/**
* @see workbench/routes/web.php:25
* @route '/r'
*/
export const index = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
})

index.definition = {
    methods: ["get","head"],
    url: '/r',
} satisfies RouteDefinition<["get","head"]>

/**
* @see workbench/routes/web.php:25
* @route '/r'
*/
index.url = (options?: RouteQueryOptions) => {
    return index.definition.url + queryParams(options)
}

/**
* @see workbench/routes/web.php:25
* @route '/r'
*/
index.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
})

/**
* @see workbench/routes/web.php:25
* @route '/r'
*/
index.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: index.url(options),
    method: 'head',
})

const reports = {
    index: Object.assign(index, index801d9f),
}

export default reports