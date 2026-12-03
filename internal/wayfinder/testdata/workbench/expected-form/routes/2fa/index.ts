import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition } from './../../wayfinder'
/**
* @see \App\Http\Controllers\DisallowedMethodNameController::disallowed
* @see workbench/app/Http/Controllers/DisallowedMethodNameController.php:0
* @route '/disallowed/2fa'
*/
export const disallowed = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: disallowed.url(options),
    method: 'get',
})

disallowed.definition = {
    methods: ["get","head"],
    url: '/disallowed/2fa',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\DisallowedMethodNameController::disallowed
* @see workbench/app/Http/Controllers/DisallowedMethodNameController.php:0
* @route '/disallowed/2fa'
*/
disallowed.url = (options?: RouteQueryOptions) => {
    return disallowed.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\DisallowedMethodNameController::disallowed
* @see workbench/app/Http/Controllers/DisallowedMethodNameController.php:0
* @route '/disallowed/2fa'
*/
disallowed.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: disallowed.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\DisallowedMethodNameController::disallowed
* @see workbench/app/Http/Controllers/DisallowedMethodNameController.php:0
* @route '/disallowed/2fa'
*/
disallowed.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: disallowed.url(options),
    method: 'head',
})

/**
* @see \App\Http\Controllers\DisallowedMethodNameController::disallowed
* @see workbench/app/Http/Controllers/DisallowedMethodNameController.php:0
* @route '/disallowed/2fa'
*/
const disallowedForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: disallowed.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\DisallowedMethodNameController::disallowed
* @see workbench/app/Http/Controllers/DisallowedMethodNameController.php:0
* @route '/disallowed/2fa'
*/
disallowedForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: disallowed.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\DisallowedMethodNameController::disallowed
* @see workbench/app/Http/Controllers/DisallowedMethodNameController.php:0
* @route '/disallowed/2fa'
*/
disallowedForm.head = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: disallowed.url({
        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
            _method: 'HEAD',
            ...(options?.query ?? options?.mergeQuery ?? {}),
        }
    }),
    method: 'get',
})

disallowed.form = disallowedForm

const method2fa = {
    disallowed: Object.assign(disallowed, disallowed),
}

export default method2fa