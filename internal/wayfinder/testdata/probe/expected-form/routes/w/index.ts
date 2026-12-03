import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition } from './../../wayfinder'
import method0 from './0'
import method0 from './0'
/**
* @see workbench/routes/web.php:16
* @route '/wx'
*/
export const x = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: x.url(options),
    method: 'get',
})

x.definition = {
    methods: ["get","head"],
    url: '/wx',
} satisfies RouteDefinition<["get","head"]>

/**
* @see workbench/routes/web.php:16
* @route '/wx'
*/
x.url = (options?: RouteQueryOptions) => {
    return x.definition.url + queryParams(options)
}

/**
* @see workbench/routes/web.php:16
* @route '/wx'
*/
x.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: x.url(options),
    method: 'get',
})

/**
* @see workbench/routes/web.php:16
* @route '/wx'
*/
x.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: x.url(options),
    method: 'head',
})

/**
* @see workbench/routes/web.php:16
* @route '/wx'
*/
const xForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: x.url(options),
    method: 'get',
})

/**
* @see workbench/routes/web.php:16
* @route '/wx'
*/
xForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: x.url(options),
    method: 'get',
})

/**
* @see workbench/routes/web.php:16
* @route '/wx'
*/
xForm.head = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: x.url({
        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
            _method: 'HEAD',
            ...(options?.query ?? options?.mergeQuery ?? {}),
        }
    }),
    method: 'get',
})

x.form = xForm

const w = {
    0: Object.assign(method0, method0),
    x: Object.assign(x, x),
}

export default w

const w = {
    0: Object.assign(method0, method0),
    y: Object.assign(y, y),
}

export default w

const w = {
    a: Object.assign(a, a),
}

export default w