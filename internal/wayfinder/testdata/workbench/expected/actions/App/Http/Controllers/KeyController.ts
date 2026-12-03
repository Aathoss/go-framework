import { queryParams, type RouteQueryOptions, type RouteDefinition, applyUrlDefaults } from './../../../../wayfinder'
/**
* @see \App\Http\Controllers\KeyController::show
* @see workbench/app/Http/Controllers/KeyController.php:7
* @route '/keys/{key}'
*/
export const show = (args: { key: string | number } | [key: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: show.url(args, options),
    method: 'get',
})

show.definition = {
    methods: ["get","head"],
    url: '/keys/{key}',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\KeyController::show
* @see workbench/app/Http/Controllers/KeyController.php:7
* @route '/keys/{key}'
*/
show.url = (args: { key: string | number } | [key: string | number ] | string | number, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { key: args }
    }

    if (Array.isArray(args)) {
        args = {
            key: args[0],
        }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
        key: args.key,
    }

    return show.definition.url
            .replace('{key}', parsedArgs.key.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\KeyController::show
* @see workbench/app/Http/Controllers/KeyController.php:7
* @route '/keys/{key}'
*/
show.get = (args: { key: string | number } | [key: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: show.url(args, options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\KeyController::show
* @see workbench/app/Http/Controllers/KeyController.php:7
* @route '/keys/{key}'
*/
show.head = (args: { key: string | number } | [key: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: show.url(args, options),
    method: 'head',
})

/**
* @see \App\Http\Controllers\KeyController::edit
* @see workbench/app/Http/Controllers/KeyController.php:12
* @route '/keys/{key}/edit'
*/
export const edit = (args: { key: string | number | { uuid: string | number } } | [key: string | number | { uuid: string | number } ] | string | number | { uuid: string | number }, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: edit.url(args, options),
    method: 'get',
})

edit.definition = {
    methods: ["get","head"],
    url: '/keys/{key}/edit',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\KeyController::edit
* @see workbench/app/Http/Controllers/KeyController.php:12
* @route '/keys/{key}/edit'
*/
edit.url = (args: { key: string | number | { uuid: string | number } } | [key: string | number | { uuid: string | number } ] | string | number | { uuid: string | number }, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { key: args }
    }

    if (typeof args === 'object' && !Array.isArray(args) && 'uuid' in args) {
        args = { key: args.uuid }
    }

    if (Array.isArray(args)) {
        args = {
            key: args[0],
        }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
        key: typeof args.key === 'object'
        ? args.key.uuid
        : args.key,
    }

    return edit.definition.url
            .replace('{key}', parsedArgs.key.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\KeyController::edit
* @see workbench/app/Http/Controllers/KeyController.php:12
* @route '/keys/{key}/edit'
*/
edit.get = (args: { key: string | number | { uuid: string | number } } | [key: string | number | { uuid: string | number } ] | string | number | { uuid: string | number }, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: edit.url(args, options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\KeyController::edit
* @see workbench/app/Http/Controllers/KeyController.php:12
* @route '/keys/{key}/edit'
*/
edit.head = (args: { key: string | number | { uuid: string | number } } | [key: string | number | { uuid: string | number } ] | string | number | { uuid: string | number }, options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: edit.url(args, options),
    method: 'head',
})

const KeyController = { show, edit }

export default KeyController