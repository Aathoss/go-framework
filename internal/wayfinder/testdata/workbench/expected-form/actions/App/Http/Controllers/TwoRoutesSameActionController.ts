import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition } from './../../../../wayfinder'
/**
* @see \App\Http\Controllers\TwoRoutesSameActionController::same
* @see workbench/app/Http/Controllers/TwoRoutesSameActionController.php:7
* @route '/two-routes-one-action-1'
*/
const same0d99adf423b1c21697a51c784d2db75a = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: same0d99adf423b1c21697a51c784d2db75a.url(options),
    method: 'get',
})

same0d99adf423b1c21697a51c784d2db75a.definition = {
    methods: ["get","head"],
    url: '/two-routes-one-action-1',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\TwoRoutesSameActionController::same
* @see workbench/app/Http/Controllers/TwoRoutesSameActionController.php:7
* @route '/two-routes-one-action-1'
*/
same0d99adf423b1c21697a51c784d2db75a.url = (options?: RouteQueryOptions) => {
    return same0d99adf423b1c21697a51c784d2db75a.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\TwoRoutesSameActionController::same
* @see workbench/app/Http/Controllers/TwoRoutesSameActionController.php:7
* @route '/two-routes-one-action-1'
*/
same0d99adf423b1c21697a51c784d2db75a.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: same0d99adf423b1c21697a51c784d2db75a.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\TwoRoutesSameActionController::same
* @see workbench/app/Http/Controllers/TwoRoutesSameActionController.php:7
* @route '/two-routes-one-action-1'
*/
same0d99adf423b1c21697a51c784d2db75a.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: same0d99adf423b1c21697a51c784d2db75a.url(options),
    method: 'head',
})

/**
* @see \App\Http\Controllers\TwoRoutesSameActionController::same
* @see workbench/app/Http/Controllers/TwoRoutesSameActionController.php:7
* @route '/two-routes-one-action-1'
*/
const same0d99adf423b1c21697a51c784d2db75aForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: same0d99adf423b1c21697a51c784d2db75a.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\TwoRoutesSameActionController::same
* @see workbench/app/Http/Controllers/TwoRoutesSameActionController.php:7
* @route '/two-routes-one-action-1'
*/
same0d99adf423b1c21697a51c784d2db75aForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: same0d99adf423b1c21697a51c784d2db75a.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\TwoRoutesSameActionController::same
* @see workbench/app/Http/Controllers/TwoRoutesSameActionController.php:7
* @route '/two-routes-one-action-1'
*/
same0d99adf423b1c21697a51c784d2db75aForm.head = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: same0d99adf423b1c21697a51c784d2db75a.url({
        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
            _method: 'HEAD',
            ...(options?.query ?? options?.mergeQuery ?? {}),
        }
    }),
    method: 'get',
})

same0d99adf423b1c21697a51c784d2db75a.form = same0d99adf423b1c21697a51c784d2db75aForm
/**
* @see \App\Http\Controllers\TwoRoutesSameActionController::same
* @see workbench/app/Http/Controllers/TwoRoutesSameActionController.php:7
* @route '/two-routes-one-action-2'
*/
const sameb17d88762f965b0ddb8fdda230d8701f = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: sameb17d88762f965b0ddb8fdda230d8701f.url(options),
    method: 'get',
})

sameb17d88762f965b0ddb8fdda230d8701f.definition = {
    methods: ["get","head"],
    url: '/two-routes-one-action-2',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\TwoRoutesSameActionController::same
* @see workbench/app/Http/Controllers/TwoRoutesSameActionController.php:7
* @route '/two-routes-one-action-2'
*/
sameb17d88762f965b0ddb8fdda230d8701f.url = (options?: RouteQueryOptions) => {
    return sameb17d88762f965b0ddb8fdda230d8701f.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\TwoRoutesSameActionController::same
* @see workbench/app/Http/Controllers/TwoRoutesSameActionController.php:7
* @route '/two-routes-one-action-2'
*/
sameb17d88762f965b0ddb8fdda230d8701f.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: sameb17d88762f965b0ddb8fdda230d8701f.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\TwoRoutesSameActionController::same
* @see workbench/app/Http/Controllers/TwoRoutesSameActionController.php:7
* @route '/two-routes-one-action-2'
*/
sameb17d88762f965b0ddb8fdda230d8701f.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: sameb17d88762f965b0ddb8fdda230d8701f.url(options),
    method: 'head',
})

/**
* @see \App\Http\Controllers\TwoRoutesSameActionController::same
* @see workbench/app/Http/Controllers/TwoRoutesSameActionController.php:7
* @route '/two-routes-one-action-2'
*/
const sameb17d88762f965b0ddb8fdda230d8701fForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: sameb17d88762f965b0ddb8fdda230d8701f.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\TwoRoutesSameActionController::same
* @see workbench/app/Http/Controllers/TwoRoutesSameActionController.php:7
* @route '/two-routes-one-action-2'
*/
sameb17d88762f965b0ddb8fdda230d8701fForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: sameb17d88762f965b0ddb8fdda230d8701f.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\TwoRoutesSameActionController::same
* @see workbench/app/Http/Controllers/TwoRoutesSameActionController.php:7
* @route '/two-routes-one-action-2'
*/
sameb17d88762f965b0ddb8fdda230d8701fForm.head = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: sameb17d88762f965b0ddb8fdda230d8701f.url({
        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
            _method: 'HEAD',
            ...(options?.query ?? options?.mergeQuery ?? {}),
        }
    }),
    method: 'get',
})

sameb17d88762f965b0ddb8fdda230d8701f.form = sameb17d88762f965b0ddb8fdda230d8701fForm

/**
* Multiple routes resolve to \App\Http\Controllers\TwoRoutesSameActionController::same, so this export is a
* dictionary keyed by URI rather than a callable, with the verbs prefixed where two routes share a URI.
* Call a specific route with `same['<key>'](...)`, or import the route by name from your
* generated `routes/` directory.
*/
export const same = {
    '/two-routes-one-action-1': same0d99adf423b1c21697a51c784d2db75a,
    '/two-routes-one-action-2': sameb17d88762f965b0ddb8fdda230d8701f,
}

const TwoRoutesSameActionController = { same }

export default TwoRoutesSameActionController