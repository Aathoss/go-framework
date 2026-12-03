import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition } from './../../wayfinder'
/**
* @see \App\Http\Controllers\DisallowedMethodNameController::login
* @see workbench/app/Http/Controllers/DisallowedMethodNameController.php:0
* @route '/disallowed/default'
*/
export const login = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: login.url(options),
    method: 'get',
})

login.definition = {
    methods: ["get","head"],
    url: '/disallowed/default',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\DisallowedMethodNameController::login
* @see workbench/app/Http/Controllers/DisallowedMethodNameController.php:0
* @route '/disallowed/default'
*/
login.url = (options?: RouteQueryOptions) => {
    return login.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\DisallowedMethodNameController::login
* @see workbench/app/Http/Controllers/DisallowedMethodNameController.php:0
* @route '/disallowed/default'
*/
login.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: login.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\DisallowedMethodNameController::login
* @see workbench/app/Http/Controllers/DisallowedMethodNameController.php:0
* @route '/disallowed/default'
*/
login.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: login.url(options),
    method: 'head',
})

/**
* @see \App\Http\Controllers\DisallowedMethodNameController::login
* @see workbench/app/Http/Controllers/DisallowedMethodNameController.php:0
* @route '/disallowed/default'
*/
const loginForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: login.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\DisallowedMethodNameController::login
* @see workbench/app/Http/Controllers/DisallowedMethodNameController.php:0
* @route '/disallowed/default'
*/
loginForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: login.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\DisallowedMethodNameController::login
* @see workbench/app/Http/Controllers/DisallowedMethodNameController.php:0
* @route '/disallowed/default'
*/
loginForm.head = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: login.url({
        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
            _method: 'HEAD',
            ...(options?.query ?? options?.mergeQuery ?? {}),
        }
    }),
    method: 'get',
})

login.form = loginForm

const defaultMethod = {
    login: Object.assign(login, login),
}

export default defaultMethod