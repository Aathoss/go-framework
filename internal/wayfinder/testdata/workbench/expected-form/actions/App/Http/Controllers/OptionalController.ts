import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition, applyUrlDefaults, validateParameters } from './../../../../wayfinder'
/**
* @see \App\Http\Controllers\OptionalController::optional
* @see workbench/app/Http/Controllers/OptionalController.php:7
* @route '/optional/{parameter?}'
*/
export const optional = (args?: { parameter?: string | number } | [parameter: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: optional.url(args, options),
    method: 'post',
})

optional.definition = {
    methods: ["post"],
    url: '/optional/{parameter?}',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\OptionalController::optional
* @see workbench/app/Http/Controllers/OptionalController.php:7
* @route '/optional/{parameter?}'
*/
optional.url = (args?: { parameter?: string | number } | [parameter: string | number ] | string | number, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { parameter: args }
    }

    if (Array.isArray(args)) {
        args = {
            parameter: args[0],
        }
    }

    args = applyUrlDefaults(args)

    validateParameters(args, [
        "parameter",
    ])

    const parsedArgs = {
        parameter: args?.parameter,
    }

    return optional.definition.url
            .replace('{parameter?}', parsedArgs.parameter?.toString() ?? '')
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\OptionalController::optional
* @see workbench/app/Http/Controllers/OptionalController.php:7
* @route '/optional/{parameter?}'
*/
optional.post = (args?: { parameter?: string | number } | [parameter: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: optional.url(args, options),
    method: 'post',
})

/**
* @see \App\Http\Controllers\OptionalController::optional
* @see workbench/app/Http/Controllers/OptionalController.php:7
* @route '/optional/{parameter?}'
*/
const optionalForm = (args?: { parameter?: string | number } | [parameter: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: optional.url(args, options),
    method: 'post',
})

/**
* @see \App\Http\Controllers\OptionalController::optional
* @see workbench/app/Http/Controllers/OptionalController.php:7
* @route '/optional/{parameter?}'
*/
optionalForm.post = (args?: { parameter?: string | number } | [parameter: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: optional.url(args, options),
    method: 'post',
})

optional.form = optionalForm

/**
* @see \App\Http\Controllers\OptionalController::manyOptional
* @see workbench/app/Http/Controllers/OptionalController.php:12
* @route '/many-optional/{one?}/{two?}/{three?}'
*/
export const manyOptional = (args?: { one?: string | number, two?: string | number, three?: string | number } | [one: string | number, two: string | number, three: string | number ], options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: manyOptional.url(args, options),
    method: 'post',
})

manyOptional.definition = {
    methods: ["post"],
    url: '/many-optional/{one?}/{two?}/{three?}',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\OptionalController::manyOptional
* @see workbench/app/Http/Controllers/OptionalController.php:12
* @route '/many-optional/{one?}/{two?}/{three?}'
*/
manyOptional.url = (args?: { one?: string | number, two?: string | number, three?: string | number } | [one: string | number, two: string | number, three: string | number ], options?: RouteQueryOptions) => {
    if (Array.isArray(args)) {
        args = {
            one: args[0],
            two: args[1],
            three: args[2],
        }
    }

    args = applyUrlDefaults(args)

    validateParameters(args, [
        "one",
        "two",
        "three",
    ])

    const parsedArgs = {
        one: args?.one,
        two: args?.two,
        three: args?.three,
    }

    return manyOptional.definition.url
            .replace('{one?}', parsedArgs.one?.toString() ?? '')
            .replace('{two?}', parsedArgs.two?.toString() ?? '')
            .replace('{three?}', parsedArgs.three?.toString() ?? '')
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\OptionalController::manyOptional
* @see workbench/app/Http/Controllers/OptionalController.php:12
* @route '/many-optional/{one?}/{two?}/{three?}'
*/
manyOptional.post = (args?: { one?: string | number, two?: string | number, three?: string | number } | [one: string | number, two: string | number, three: string | number ], options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: manyOptional.url(args, options),
    method: 'post',
})

/**
* @see \App\Http\Controllers\OptionalController::manyOptional
* @see workbench/app/Http/Controllers/OptionalController.php:12
* @route '/many-optional/{one?}/{two?}/{three?}'
*/
const manyOptionalForm = (args?: { one?: string | number, two?: string | number, three?: string | number } | [one: string | number, two: string | number, three: string | number ], options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: manyOptional.url(args, options),
    method: 'post',
})

/**
* @see \App\Http\Controllers\OptionalController::manyOptional
* @see workbench/app/Http/Controllers/OptionalController.php:12
* @route '/many-optional/{one?}/{two?}/{three?}'
*/
manyOptionalForm.post = (args?: { one?: string | number, two?: string | number, three?: string | number } | [one: string | number, two: string | number, three: string | number ], options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: manyOptional.url(args, options),
    method: 'post',
})

manyOptional.form = manyOptionalForm

const OptionalController = { optional, manyOptional }

export default OptionalController