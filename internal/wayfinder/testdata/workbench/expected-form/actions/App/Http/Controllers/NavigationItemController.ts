import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition, applyUrlDefaults } from './../../../../wayfinder'
/**
* @see \App\Http\Controllers\NavigationItemController::options
* @see workbench/app/Http/Controllers/NavigationItemController.php:7
* @route '/navigation-items/{item}/options'
*/
export const options = (args: { item: string | number } | [item: string | number ] | string | number, routeOptions?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: options.url(args, routeOptions),
    method: 'get',
})

options.definition = {
    methods: ["get","head"],
    url: '/navigation-items/{item}/options',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\NavigationItemController::options
* @see workbench/app/Http/Controllers/NavigationItemController.php:7
* @route '/navigation-items/{item}/options'
*/
options.url = (args: { item: string | number } | [item: string | number ] | string | number, routeOptions?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { item: args }
    }

    if (Array.isArray(args)) {
        args = {
            item: args[0],
        }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
        item: args.item,
    }

    return options.definition.url
            .replace('{item}', parsedArgs.item.toString())
            .replace(/\/+$/, '')
    + queryParams(routeOptions)
}

/**
* @see \App\Http\Controllers\NavigationItemController::options
* @see workbench/app/Http/Controllers/NavigationItemController.php:7
* @route '/navigation-items/{item}/options'
*/
options.get = (args: { item: string | number } | [item: string | number ] | string | number, routeOptions?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: options.url(args, routeOptions),
    method: 'get',
})

/**
* @see \App\Http\Controllers\NavigationItemController::options
* @see workbench/app/Http/Controllers/NavigationItemController.php:7
* @route '/navigation-items/{item}/options'
*/
options.head = (args: { item: string | number } | [item: string | number ] | string | number, routeOptions?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: options.url(args, routeOptions),
    method: 'head',
})

/**
* @see \App\Http\Controllers\NavigationItemController::options
* @see workbench/app/Http/Controllers/NavigationItemController.php:7
* @route '/navigation-items/{item}/options'
*/
const optionsForm = (args: { item: string | number } | [item: string | number ] | string | number, routeOptions?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: options.url(
    args,
    routeOptions
   ),
    method: 'get',
})

/**
* @see \App\Http\Controllers\NavigationItemController::options
* @see workbench/app/Http/Controllers/NavigationItemController.php:7
* @route '/navigation-items/{item}/options'
*/
optionsForm.get = (args: { item: string | number } | [item: string | number ] | string | number, routeOptions?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: options.url(
    args,
    routeOptions
   ),
    method: 'get',
})

/**
* @see \App\Http\Controllers\NavigationItemController::options
* @see workbench/app/Http/Controllers/NavigationItemController.php:7
* @route '/navigation-items/{item}/options'
*/
optionsForm.head = (args: { item: string | number } | [item: string | number ] | string | number, routeOptions?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: options.url(args, {
        [routeOptions?.mergeQuery ? 'mergeQuery' : 'query']: {
            _method: 'HEAD',
            ...(routeOptions?.query ?? routeOptions?.mergeQuery ?? {}),
        }
    }),
    method: 'get',
})

options.form = optionsForm

const NavigationItemController = { options }

export default NavigationItemController