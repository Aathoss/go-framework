import { queryParams, type RouteQueryOptions, type RouteDefinition, applyUrlDefaults } from './../../../../wayfinder'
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

const AuditEntryController = { show }

export default AuditEntryController