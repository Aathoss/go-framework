import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition, applyUrlDefaults } from './../../wayfinder'
/**
* @see \App\Http\Controllers\SearchController::index
* @see workbench/app/Http/Controllers/SearchController.php:7
* @route '/search'
*/
export const index = (options?: RouteQueryOptions): RouteDefinition<'query'> => ({
    url: index.url(options),
    method: 'query',
})

index.definition = {
    methods: ["query"],
    url: '/search',
} satisfies RouteDefinition<["query"]>

/**
* @see \App\Http\Controllers\SearchController::index
* @see workbench/app/Http/Controllers/SearchController.php:7
* @route '/search'
*/
index.url = (options?: RouteQueryOptions) => {
    return index.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\SearchController::index
* @see workbench/app/Http/Controllers/SearchController.php:7
* @route '/search'
*/
index.query = (options?: RouteQueryOptions): RouteDefinition<'query'> => ({
    url: index.url(options),
    method: 'query',
})

/**
* @see \App\Http\Controllers\SearchController::index
* @see workbench/app/Http/Controllers/SearchController.php:7
* @route '/search'
*/
const indexForm = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: index.url({
        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
            _method: 'QUERY',
            ...(options?.query ?? options?.mergeQuery ?? {}),
        }
    }),
    method: 'post',
})

/**
* @see \App\Http\Controllers\SearchController::index
* @see workbench/app/Http/Controllers/SearchController.php:7
* @route '/search'
*/
indexForm.query = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: index.url({
        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
            _method: 'QUERY',
            ...(options?.query ?? options?.mergeQuery ?? {}),
        }
    }),
    method: 'post',
})

index.form = indexForm

/**
* @see \App\Http\Controllers\SearchController::show
* @see workbench/app/Http/Controllers/SearchController.php:12
* @route '/search/{type}'
*/
export const show = (args: { type: string | number } | [type: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: show.url(args, options),
    method: 'get',
})

show.definition = {
    methods: ["get","query","head"],
    url: '/search/{type}',
} satisfies RouteDefinition<["get","query","head"]>

/**
* @see \App\Http\Controllers\SearchController::show
* @see workbench/app/Http/Controllers/SearchController.php:12
* @route '/search/{type}'
*/
show.url = (args: { type: string | number } | [type: string | number ] | string | number, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { type: args }
    }

    if (Array.isArray(args)) {
        args = {
            type: args[0],
        }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
        type: args.type,
    }

    return show.definition.url
            .replace('{type}', parsedArgs.type.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\SearchController::show
* @see workbench/app/Http/Controllers/SearchController.php:12
* @route '/search/{type}'
*/
show.get = (args: { type: string | number } | [type: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: show.url(args, options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\SearchController::show
* @see workbench/app/Http/Controllers/SearchController.php:12
* @route '/search/{type}'
*/
show.query = (args: { type: string | number } | [type: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'query'> => ({
    url: show.url(args, options),
    method: 'query',
})

/**
* @see \App\Http\Controllers\SearchController::show
* @see workbench/app/Http/Controllers/SearchController.php:12
* @route '/search/{type}'
*/
show.head = (args: { type: string | number } | [type: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: show.url(args, options),
    method: 'head',
})

/**
* @see \App\Http\Controllers\SearchController::show
* @see workbench/app/Http/Controllers/SearchController.php:12
* @route '/search/{type}'
*/
const showForm = (args: { type: string | number } | [type: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: show.url(args, options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\SearchController::show
* @see workbench/app/Http/Controllers/SearchController.php:12
* @route '/search/{type}'
*/
showForm.get = (args: { type: string | number } | [type: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: show.url(args, options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\SearchController::show
* @see workbench/app/Http/Controllers/SearchController.php:12
* @route '/search/{type}'
*/
showForm.query = (args: { type: string | number } | [type: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: show.url(args, {
        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
            _method: 'QUERY',
            ...(options?.query ?? options?.mergeQuery ?? {}),
        }
    }),
    method: 'post',
})

/**
* @see \App\Http\Controllers\SearchController::show
* @see workbench/app/Http/Controllers/SearchController.php:12
* @route '/search/{type}'
*/
showForm.head = (args: { type: string | number } | [type: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: show.url(args, {
        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
            _method: 'HEAD',
            ...(options?.query ?? options?.mergeQuery ?? {}),
        }
    }),
    method: 'get',
})

show.form = showForm

const search = {
    index: Object.assign(index, index),
    show: Object.assign(show, show),
}

export default search