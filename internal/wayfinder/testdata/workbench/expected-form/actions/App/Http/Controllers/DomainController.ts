import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition, applyUrlDefaults, validateParameters } from './../../../../wayfinder'
/**
* @see \App\Http\Controllers\DomainController::fixedDomain
* @see workbench/app/Http/Controllers/DomainController.php:7
* @route '//example.test/fixed-domain/{param}'
*/
export const fixedDomain = (args: { param: string | number } | [param: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: fixedDomain.url(args, options),
    method: 'get',
})

fixedDomain.definition = {
    methods: ["get","head"],
    url: '//example.test/fixed-domain/{param}',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\DomainController::fixedDomain
* @see workbench/app/Http/Controllers/DomainController.php:7
* @route '//example.test/fixed-domain/{param}'
*/
fixedDomain.url = (args: { param: string | number } | [param: string | number ] | string | number, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { param: args }
    }

    if (Array.isArray(args)) {
        args = {
            param: args[0],
        }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
        param: args.param,
    }

    return fixedDomain.definition.url
            .replace('{param}', parsedArgs.param.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\DomainController::fixedDomain
* @see workbench/app/Http/Controllers/DomainController.php:7
* @route '//example.test/fixed-domain/{param}'
*/
fixedDomain.get = (args: { param: string | number } | [param: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: fixedDomain.url(args, options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\DomainController::fixedDomain
* @see workbench/app/Http/Controllers/DomainController.php:7
* @route '//example.test/fixed-domain/{param}'
*/
fixedDomain.head = (args: { param: string | number } | [param: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: fixedDomain.url(args, options),
    method: 'head',
})

/**
* @see \App\Http\Controllers\DomainController::fixedDomain
* @see workbench/app/Http/Controllers/DomainController.php:7
* @route '//example.test/fixed-domain/{param}'
*/
const fixedDomainForm = (args: { param: string | number } | [param: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: fixedDomain.url(args, options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\DomainController::fixedDomain
* @see workbench/app/Http/Controllers/DomainController.php:7
* @route '//example.test/fixed-domain/{param}'
*/
fixedDomainForm.get = (args: { param: string | number } | [param: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: fixedDomain.url(args, options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\DomainController::fixedDomain
* @see workbench/app/Http/Controllers/DomainController.php:7
* @route '//example.test/fixed-domain/{param}'
*/
fixedDomainForm.head = (args: { param: string | number } | [param: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: fixedDomain.url(args, {
        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
            _method: 'HEAD',
            ...(options?.query ?? options?.mergeQuery ?? {}),
        }
    }),
    method: 'get',
})

fixedDomain.form = fixedDomainForm

/**
* @see \App\Http\Controllers\DomainController::defaultParametersDomain
* @see workbench/app/Http/Controllers/DomainController.php:12
* @param defaultDomain - Default: 'tim.macdonald'
* @route '//{defaultDomain?}.au/default-parameters-domain/{param}'
*/
export const defaultParametersDomain = (args: { defaultDomain?: string | number, param: string | number } | [defaultDomain: string | number, param: string | number ], options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: defaultParametersDomain.url(args, options),
    method: 'get',
})

defaultParametersDomain.definition = {
    methods: ["get","head"],
    url: '//{defaultDomain?}.au/default-parameters-domain/{param}',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\DomainController::defaultParametersDomain
* @see workbench/app/Http/Controllers/DomainController.php:12
* @param defaultDomain - Default: 'tim.macdonald'
* @route '//{defaultDomain?}.au/default-parameters-domain/{param}'
*/
defaultParametersDomain.url = (args: { defaultDomain?: string | number, param: string | number } | [defaultDomain: string | number, param: string | number ], options?: RouteQueryOptions) => {
    if (Array.isArray(args)) {
        args = {
            defaultDomain: args[0],
            param: args[1],
        }
    }

    args = applyUrlDefaults(args)

    validateParameters(args, [
        "defaultDomain",
    ])

    const parsedArgs = {
        defaultDomain: args.defaultDomain ?? 'tim.macdonald',
        param: args.param,
    }

    return defaultParametersDomain.definition.url
            .replace('{defaultDomain?}', parsedArgs.defaultDomain?.toString() ?? '')
            .replace('{param}', parsedArgs.param.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\DomainController::defaultParametersDomain
* @see workbench/app/Http/Controllers/DomainController.php:12
* @param defaultDomain - Default: 'tim.macdonald'
* @route '//{defaultDomain?}.au/default-parameters-domain/{param}'
*/
defaultParametersDomain.get = (args: { defaultDomain?: string | number, param: string | number } | [defaultDomain: string | number, param: string | number ], options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: defaultParametersDomain.url(args, options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\DomainController::defaultParametersDomain
* @see workbench/app/Http/Controllers/DomainController.php:12
* @param defaultDomain - Default: 'tim.macdonald'
* @route '//{defaultDomain?}.au/default-parameters-domain/{param}'
*/
defaultParametersDomain.head = (args: { defaultDomain?: string | number, param: string | number } | [defaultDomain: string | number, param: string | number ], options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: defaultParametersDomain.url(args, options),
    method: 'head',
})

/**
* @see \App\Http\Controllers\DomainController::defaultParametersDomain
* @see workbench/app/Http/Controllers/DomainController.php:12
* @param defaultDomain - Default: 'tim.macdonald'
* @route '//{defaultDomain?}.au/default-parameters-domain/{param}'
*/
const defaultParametersDomainForm = (args: { defaultDomain?: string | number, param: string | number } | [defaultDomain: string | number, param: string | number ], options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: defaultParametersDomain.url(args, options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\DomainController::defaultParametersDomain
* @see workbench/app/Http/Controllers/DomainController.php:12
* @param defaultDomain - Default: 'tim.macdonald'
* @route '//{defaultDomain?}.au/default-parameters-domain/{param}'
*/
defaultParametersDomainForm.get = (args: { defaultDomain?: string | number, param: string | number } | [defaultDomain: string | number, param: string | number ], options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: defaultParametersDomain.url(args, options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\DomainController::defaultParametersDomain
* @see workbench/app/Http/Controllers/DomainController.php:12
* @param defaultDomain - Default: 'tim.macdonald'
* @route '//{defaultDomain?}.au/default-parameters-domain/{param}'
*/
defaultParametersDomainForm.head = (args: { defaultDomain?: string | number, param: string | number } | [defaultDomain: string | number, param: string | number ], options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: defaultParametersDomain.url(args, {
        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
            _method: 'HEAD',
            ...(options?.query ?? options?.mergeQuery ?? {}),
        }
    }),
    method: 'get',
})

defaultParametersDomain.form = defaultParametersDomainForm

const DomainController = { fixedDomain, defaultParametersDomain }

export default DomainController