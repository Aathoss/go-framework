import { queryParams, type RouteQueryOptions, type RouteDefinition } from './../../wayfinder'
import posts from './posts'
/**
* @see workbench/routes/web.php:19
* @route '/pi'
*/
export const index = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
})

index.definition = {
    methods: ["get","head"],
    url: '/pi',
} satisfies RouteDefinition<["get","head"]>

/**
* @see workbench/routes/web.php:19
* @route '/pi'
*/
index.url = (options?: RouteQueryOptions) => {
    return index.definition.url + queryParams(options)
}

/**
* @see workbench/routes/web.php:19
* @route '/pi'
*/
index.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
})

/**
* @see workbench/routes/web.php:19
* @route '/pi'
*/
index.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: index.url(options),
    method: 'head',
})

const postsNamespace = {
    posts: Object.assign(posts, posts),
    index: Object.assign(index, index),
}

export default postsNamespace