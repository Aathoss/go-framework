import { queryParams, type RouteQueryOptions, type RouteDefinition } from './../../wayfinder'
import method0 from './0'
/**
* @see workbench/routes/web.php:9
* @route '/vedit'
*/
export const edit = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: edit.url(options),
    method: 'get',
})

edit.definition = {
    methods: ["get","head"],
    url: '/vedit',
} satisfies RouteDefinition<["get","head"]>

/**
* @see workbench/routes/web.php:9
* @route '/vedit'
*/
edit.url = (options?: RouteQueryOptions) => {
    return edit.definition.url + queryParams(options)
}

/**
* @see workbench/routes/web.php:9
* @route '/vedit'
*/
edit.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: edit.url(options),
    method: 'get',
})

/**
* @see workbench/routes/web.php:9
* @route '/vedit'
*/
edit.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: edit.url(options),
    method: 'head',
})

const v = {
    0: Object.assign(method0, method0),
    edit: Object.assign(edit, edit),
}

export default v

const v = {
    show: Object.assign(show, show),
}

export default v