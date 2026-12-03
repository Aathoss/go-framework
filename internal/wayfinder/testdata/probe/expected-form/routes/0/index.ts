import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition } from './../../wayfinder'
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

/**
* @see workbench/routes/web.php:42
* @route '/zc'
*/
const cForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: c.url(options),
    method: 'get',
})

/**
* @see workbench/routes/web.php:42
* @route '/zc'
*/
cForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: c.url(options),
    method: 'get',
})

/**
* @see workbench/routes/web.php:42
* @route '/zc'
*/
cForm.head = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: c.url({
        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
            _method: 'HEAD',
            ...(options?.query ?? options?.mergeQuery ?? {}),
        }
    }),
    method: 'get',
})

c.form = cForm

const method0 = {
    a: Object.assign(a, a),
    c: Object.assign(c, c),
}

export default method0