import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition, applyUrlDefaults } from './../../../../wayfinder'
/**
* @see \App\Http\Controllers\AuditEntryController::show
* @see workbench/app/Http/Controllers/AuditEntryController.php:9
* @route '/audit-entries/{audit_entry}'
*/
export const show = (args: { audit_entry: string | number | { id: string | number } } | [audit_entry: string | number | { id: string | number } ] | string | number | { id: string | number }, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: show.url(args, options),
    method: 'get',
})

show.definition = {
    methods: ["get","head"],
    url: '/audit-entries/{audit_entry}',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\AuditEntryController::show
* @see workbench/app/Http/Controllers/AuditEntryController.php:9
* @route '/audit-entries/{audit_entry}'
*/
show.url = (args: { audit_entry: string | number | { id: string | number } } | [audit_entry: string | number | { id: string | number } ] | string | number | { id: string | number }, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { audit_entry: args }
    }

    if (typeof args === 'object' && !Array.isArray(args) && 'id' in args) {
        args = { audit_entry: args.id }
    }

    if (Array.isArray(args)) {
        args = {
            audit_entry: args[0],
        }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
        audit_entry: typeof args.audit_entry === 'object'
        ? args.audit_entry.id
        : args.audit_entry,
    }

    return show.definition.url
            .replace('{audit_entry}', parsedArgs.audit_entry.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\AuditEntryController::show
* @see workbench/app/Http/Controllers/AuditEntryController.php:9
* @route '/audit-entries/{audit_entry}'
*/
show.get = (args: { audit_entry: string | number | { id: string | number } } | [audit_entry: string | number | { id: string | number } ] | string | number | { id: string | number }, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: show.url(args, options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\AuditEntryController::show
* @see workbench/app/Http/Controllers/AuditEntryController.php:9
* @route '/audit-entries/{audit_entry}'
*/
show.head = (args: { audit_entry: string | number | { id: string | number } } | [audit_entry: string | number | { id: string | number } ] | string | number | { id: string | number }, options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: show.url(args, options),
    method: 'head',
})

/**
* @see \App\Http\Controllers\AuditEntryController::show
* @see workbench/app/Http/Controllers/AuditEntryController.php:9
* @route '/audit-entries/{audit_entry}'
*/
const showForm = (args: { audit_entry: string | number | { id: string | number } } | [audit_entry: string | number | { id: string | number } ] | string | number | { id: string | number }, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: show.url(args, options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\AuditEntryController::show
* @see workbench/app/Http/Controllers/AuditEntryController.php:9
* @route '/audit-entries/{audit_entry}'
*/
showForm.get = (args: { audit_entry: string | number | { id: string | number } } | [audit_entry: string | number | { id: string | number } ] | string | number | { id: string | number }, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: show.url(args, options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\AuditEntryController::show
* @see workbench/app/Http/Controllers/AuditEntryController.php:9
* @route '/audit-entries/{audit_entry}'
*/
showForm.head = (args: { audit_entry: string | number | { id: string | number } } | [audit_entry: string | number | { id: string | number } ] | string | number | { id: string | number }, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: show.url(args, {
        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
            _method: 'HEAD',
            ...(options?.query ?? options?.mergeQuery ?? {}),
        }
    }),
    method: 'get',
})

show.form = showForm

const AuditEntryController = { show }

export default AuditEntryController