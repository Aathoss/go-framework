import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition, applyUrlDefaults, validateParameters } from './../../../../wayfinder'
/**
* @see \App\Http\Controllers\UrlDefaultsController::onlyDefaults
* @see workbench/app/Http/Controllers/UrlDefaultsController.php:7
* @param locale - Default: 'en'
* @route '/with-defaults/{locale?}'
*/
export const onlyDefaults = (args?: { locale?: string | number } | [locale: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: onlyDefaults.url(args, options),
    method: 'post',
})

onlyDefaults.definition = {
    methods: ["post"],
    url: '/with-defaults/{locale?}',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\UrlDefaultsController::onlyDefaults
* @see workbench/app/Http/Controllers/UrlDefaultsController.php:7
* @param locale - Default: 'en'
* @route '/with-defaults/{locale?}'
*/
onlyDefaults.url = (args?: { locale?: string | number } | [locale: string | number ] | string | number, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { locale: args }
    }

    if (Array.isArray(args)) {
        args = {
            locale: args[0],
        }
    }

    args = applyUrlDefaults(args)

    validateParameters(args, [
        "locale",
    ])

    const parsedArgs = {
        locale: args?.locale ?? 'en',
    }

    return onlyDefaults.definition.url
            .replace('{locale?}', parsedArgs.locale?.toString() ?? '')
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\UrlDefaultsController::onlyDefaults
* @see workbench/app/Http/Controllers/UrlDefaultsController.php:7
* @param locale - Default: 'en'
* @route '/with-defaults/{locale?}'
*/
onlyDefaults.post = (args?: { locale?: string | number } | [locale: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: onlyDefaults.url(args, options),
    method: 'post',
})

/**
* @see \App\Http\Controllers\UrlDefaultsController::onlyDefaults
* @see workbench/app/Http/Controllers/UrlDefaultsController.php:7
* @param locale - Default: 'en'
* @route '/with-defaults/{locale?}'
*/
const onlyDefaultsForm = (args?: { locale?: string | number } | [locale: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: onlyDefaults.url(args, options),
    method: 'post',
})

/**
* @see \App\Http\Controllers\UrlDefaultsController::onlyDefaults
* @see workbench/app/Http/Controllers/UrlDefaultsController.php:7
* @param locale - Default: 'en'
* @route '/with-defaults/{locale?}'
*/
onlyDefaultsForm.post = (args?: { locale?: string | number } | [locale: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: onlyDefaults.url(args, options),
    method: 'post',
})

onlyDefaults.form = onlyDefaultsForm

/**
* @see \App\Http\Controllers\UrlDefaultsController::mixedDefaults
* @see workbench/app/Http/Controllers/UrlDefaultsController.php:12
* @param locale - Default: 'en'
* @route '/with-defaults/{locale?}/also/{timezone}'
*/
export const mixedDefaults = (args: { locale?: string | number, timezone: string | number } | [locale: string | number, timezone: string | number ], options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: mixedDefaults.url(args, options),
    method: 'post',
})

mixedDefaults.definition = {
    methods: ["post"],
    url: '/with-defaults/{locale?}/also/{timezone}',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\UrlDefaultsController::mixedDefaults
* @see workbench/app/Http/Controllers/UrlDefaultsController.php:12
* @param locale - Default: 'en'
* @route '/with-defaults/{locale?}/also/{timezone}'
*/
mixedDefaults.url = (args: { locale?: string | number, timezone: string | number } | [locale: string | number, timezone: string | number ], options?: RouteQueryOptions) => {
    if (Array.isArray(args)) {
        args = {
            locale: args[0],
            timezone: args[1],
        }
    }

    args = applyUrlDefaults(args)

    validateParameters(args, [
        "locale",
    ])

    const parsedArgs = {
        locale: args.locale ?? 'en',
        timezone: args.timezone,
    }

    return mixedDefaults.definition.url
            .replace('{locale?}', parsedArgs.locale?.toString() ?? '')
            .replace('{timezone}', parsedArgs.timezone.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\UrlDefaultsController::mixedDefaults
* @see workbench/app/Http/Controllers/UrlDefaultsController.php:12
* @param locale - Default: 'en'
* @route '/with-defaults/{locale?}/also/{timezone}'
*/
mixedDefaults.post = (args: { locale?: string | number, timezone: string | number } | [locale: string | number, timezone: string | number ], options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: mixedDefaults.url(args, options),
    method: 'post',
})

/**
* @see \App\Http\Controllers\UrlDefaultsController::mixedDefaults
* @see workbench/app/Http/Controllers/UrlDefaultsController.php:12
* @param locale - Default: 'en'
* @route '/with-defaults/{locale?}/also/{timezone}'
*/
const mixedDefaultsForm = (args: { locale?: string | number, timezone: string | number } | [locale: string | number, timezone: string | number ], options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: mixedDefaults.url(args, options),
    method: 'post',
})

/**
* @see \App\Http\Controllers\UrlDefaultsController::mixedDefaults
* @see workbench/app/Http/Controllers/UrlDefaultsController.php:12
* @param locale - Default: 'en'
* @route '/with-defaults/{locale?}/also/{timezone}'
*/
mixedDefaultsForm.post = (args: { locale?: string | number, timezone: string | number } | [locale: string | number, timezone: string | number ], options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: mixedDefaults.url(args, options),
    method: 'post',
})

mixedDefaults.form = mixedDefaultsForm

const UrlDefaultsController = { onlyDefaults, mixedDefaults }

export default UrlDefaultsController