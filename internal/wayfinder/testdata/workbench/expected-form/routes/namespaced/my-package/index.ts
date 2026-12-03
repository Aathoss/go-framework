import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition } from './../../../wayfinder'
/**
* @see workbench/routes/web.php:100
* @route '/package-route'
*/
export const store = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: store.url(options),
    method: 'get',
})

store.definition = {
    methods: ["get","head"],
    url: '/package-route',
} satisfies RouteDefinition<["get","head"]>

/**
* @see workbench/routes/web.php:100
* @route '/package-route'
*/
store.url = (options?: RouteQueryOptions) => {
    return store.definition.url + queryParams(options)
}

/**
* @see workbench/routes/web.php:100
* @route '/package-route'
*/
store.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: store.url(options),
    method: 'get',
})

/**
* @see workbench/routes/web.php:100
* @route '/package-route'
*/
store.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: store.url(options),
    method: 'head',
})

/**
* @see workbench/routes/web.php:100
* @route '/package-route'
*/
const storeForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: store.url(options),
    method: 'get',
})

/**
* @see workbench/routes/web.php:100
* @route '/package-route'
*/
storeForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: store.url(options),
    method: 'get',
})

/**
* @see workbench/routes/web.php:100
* @route '/package-route'
*/
storeForm.head = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: store.url({
        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
            _method: 'HEAD',
            ...(options?.query ?? options?.mergeQuery ?? {}),
        }
    }),
    method: 'get',
})

store.form = storeForm

const myPackage = {
    store: Object.assign(store, store),
}

export default myPackage