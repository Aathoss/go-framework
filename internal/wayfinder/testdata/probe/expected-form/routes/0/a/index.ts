import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition } from './../../../wayfinder'
/**
* @see workbench/routes/web.php:41
* @route '/zab'
*/
export const b = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: b.url(options),
    method: 'get',
})

b.definition = {
    methods: ["get","head"],
    url: '/zab',
} satisfies RouteDefinition<["get","head"]>

/**
* @see workbench/routes/web.php:41
* @route '/zab'
*/
b.url = (options?: RouteQueryOptions) => {
    return b.definition.url + queryParams(options)
}

/**
* @see workbench/routes/web.php:41
* @route '/zab'
*/
b.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: b.url(options),
    method: 'get',
})

/**
* @see workbench/routes/web.php:41
* @route '/zab'
*/
b.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: b.url(options),
    method: 'head',
})

/**
* @see workbench/routes/web.php:41
* @route '/zab'
*/
const bForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: b.url(options),
    method: 'get',
})

/**
* @see workbench/routes/web.php:41
* @route '/zab'
*/
bForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: b.url(options),
    method: 'get',
})

/**
* @see workbench/routes/web.php:41
* @route '/zab'
*/
bForm.head = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: b.url({
        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
            _method: 'HEAD',
            ...(options?.query ?? options?.mergeQuery ?? {}),
        }
    }),
    method: 'get',
})

b.form = bForm

const a = {
    b: Object.assign(b, b),
}

export default a