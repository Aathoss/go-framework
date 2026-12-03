import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition } from './../../wayfinder'
/**
* @see workbench/routes/web.php:28
* @route '/if'
*/
export const foo = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: foo.url(options),
    method: 'get',
})

foo.definition = {
    methods: ["get","head"],
    url: '/if',
} satisfies RouteDefinition<["get","head"]>

/**
* @see workbench/routes/web.php:28
* @route '/if'
*/
foo.url = (options?: RouteQueryOptions) => {
    return foo.definition.url + queryParams(options)
}

/**
* @see workbench/routes/web.php:28
* @route '/if'
*/
foo.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: foo.url(options),
    method: 'get',
})

/**
* @see workbench/routes/web.php:28
* @route '/if'
*/
foo.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: foo.url(options),
    method: 'head',
})

/**
* @see workbench/routes/web.php:28
* @route '/if'
*/
const fooForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: foo.url(options),
    method: 'get',
})

/**
* @see workbench/routes/web.php:28
* @route '/if'
*/
fooForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: foo.url(options),
    method: 'get',
})

/**
* @see workbench/routes/web.php:28
* @route '/if'
*/
fooForm.head = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: foo.url({
        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
            _method: 'HEAD',
            ...(options?.query ?? options?.mergeQuery ?? {}),
        }
    }),
    method: 'get',
})

foo.form = fooForm

const index = {
    foo: Object.assign(foo, foo),
}

export default index