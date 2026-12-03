import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition } from './../../../wayfinder'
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

/**
* @see workbench/routes/web.php:113
* @route '/photos/window'
*/
const windowForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: window.url(options),
    method: 'get',
})

/**
* @see workbench/routes/web.php:113
* @route '/photos/window'
*/
windowForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: window.url(options),
    method: 'get',
})

/**
* @see workbench/routes/web.php:113
* @route '/photos/window'
*/
windowForm.head = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: window.url({
        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
            _method: 'HEAD',
            ...(options?.query ?? options?.mergeQuery ?? {}),
        }
    }),
    method: 'get',
})

window.form = windowForm

const index = {
    window: Object.assign(window, window),
}

export default index