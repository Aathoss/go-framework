import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition } from './../../wayfinder'
/**
* @see workbench/routes/web.php:11
* @route '/items0'
*/
export const method0 = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: method0.url(options),
    method: 'get',
})

method0.definition = {
    methods: ["get","head"],
    url: '/items0',
} satisfies RouteDefinition<["get","head"]>

/**
* @see workbench/routes/web.php:11
* @route '/items0'
*/
method0.url = (options?: RouteQueryOptions) => {
    return method0.definition.url + queryParams(options)
}

/**
* @see workbench/routes/web.php:11
* @route '/items0'
*/
method0.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: method0.url(options),
    method: 'get',
})

/**
* @see workbench/routes/web.php:11
* @route '/items0'
*/
method0.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: method0.url(options),
    method: 'head',
})

/**
* @see workbench/routes/web.php:11
* @route '/items0'
*/
const method0Form = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: method0.url(options),
    method: 'get',
})

/**
* @see workbench/routes/web.php:11
* @route '/items0'
*/
method0Form.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: method0.url(options),
    method: 'get',
})

/**
* @see workbench/routes/web.php:11
* @route '/items0'
*/
method0Form.head = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: method0.url({
        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
            _method: 'HEAD',
            ...(options?.query ?? options?.mergeQuery ?? {}),
        }
    }),
    method: 'get',
})

method0.form = method0Form

/**
* @see workbench/routes/web.php:12
* @route '/items1'
*/
export const method1 = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: method1.url(options),
    method: 'get',
})

method1.definition = {
    methods: ["get","head"],
    url: '/items1',
} satisfies RouteDefinition<["get","head"]>

/**
* @see workbench/routes/web.php:12
* @route '/items1'
*/
method1.url = (options?: RouteQueryOptions) => {
    return method1.definition.url + queryParams(options)
}

/**
* @see workbench/routes/web.php:12
* @route '/items1'
*/
method1.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: method1.url(options),
    method: 'get',
})

/**
* @see workbench/routes/web.php:12
* @route '/items1'
*/
method1.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: method1.url(options),
    method: 'head',
})

/**
* @see workbench/routes/web.php:12
* @route '/items1'
*/
const method1Form = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: method1.url(options),
    method: 'get',
})

/**
* @see workbench/routes/web.php:12
* @route '/items1'
*/
method1Form.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: method1.url(options),
    method: 'get',
})

/**
* @see workbench/routes/web.php:12
* @route '/items1'
*/
method1Form.head = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: method1.url({
        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
            _method: 'HEAD',
            ...(options?.query ?? options?.mergeQuery ?? {}),
        }
    }),
    method: 'get',
})

method1.form = method1Form
