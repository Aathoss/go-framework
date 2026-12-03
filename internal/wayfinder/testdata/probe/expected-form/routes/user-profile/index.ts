import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition } from './../../wayfinder'
/**
* @see workbench/routes/web.php:22
* @route '/up'
*/
export const showItem = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: showItem.url(options),
    method: 'get',
})

showItem.definition = {
    methods: ["get","head"],
    url: '/up',
} satisfies RouteDefinition<["get","head"]>

/**
* @see workbench/routes/web.php:22
* @route '/up'
*/
showItem.url = (options?: RouteQueryOptions) => {
    return showItem.definition.url + queryParams(options)
}

/**
* @see workbench/routes/web.php:22
* @route '/up'
*/
showItem.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: showItem.url(options),
    method: 'get',
})

/**
* @see workbench/routes/web.php:22
* @route '/up'
*/
showItem.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: showItem.url(options),
    method: 'head',
})

/**
* @see workbench/routes/web.php:22
* @route '/up'
*/
const showItemForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: showItem.url(options),
    method: 'get',
})

/**
* @see workbench/routes/web.php:22
* @route '/up'
*/
showItemForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: showItem.url(options),
    method: 'get',
})

/**
* @see workbench/routes/web.php:22
* @route '/up'
*/
showItemForm.head = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: showItem.url({
        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
            _method: 'HEAD',
            ...(options?.query ?? options?.mergeQuery ?? {}),
        }
    }),
    method: 'get',
})

showItem.form = showItemForm

/**
* @see workbench/routes/web.php:23
* @route '/upe'
*/
export const edit = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: edit.url(options),
    method: 'get',
})

edit.definition = {
    methods: ["get","head"],
    url: '/upe',
} satisfies RouteDefinition<["get","head"]>

/**
* @see workbench/routes/web.php:23
* @route '/upe'
*/
edit.url = (options?: RouteQueryOptions) => {
    return edit.definition.url + queryParams(options)
}

/**
* @see workbench/routes/web.php:23
* @route '/upe'
*/
edit.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: edit.url(options),
    method: 'get',
})

/**
* @see workbench/routes/web.php:23
* @route '/upe'
*/
edit.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: edit.url(options),
    method: 'head',
})

/**
* @see workbench/routes/web.php:23
* @route '/upe'
*/
const editForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: edit.url(options),
    method: 'get',
})

/**
* @see workbench/routes/web.php:23
* @route '/upe'
*/
editForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: edit.url(options),
    method: 'get',
})

/**
* @see workbench/routes/web.php:23
* @route '/upe'
*/
editForm.head = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: edit.url({
        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
            _method: 'HEAD',
            ...(options?.query ?? options?.mergeQuery ?? {}),
        }
    }),
    method: 'get',
})

edit.form = editForm

const userProfile = {
    showItem: Object.assign(showItem, showItem),
    edit: Object.assign(edit, edit),
}

export default userProfile