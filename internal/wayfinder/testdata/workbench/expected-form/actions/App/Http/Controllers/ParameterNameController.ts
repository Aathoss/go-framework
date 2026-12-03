import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition, applyUrlDefaults } from './../../../../wayfinder'
/**
* @see \App\Http\Controllers\ParameterNameController::camel
* @see workbench/app/Http/Controllers/ParameterNameController.php:7
* @route '/parameter-names/{camelCase}/camel'
*/
export const camel = (args: { camelCase: string | number } | [camelCase: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: camel.url(args, options),
    method: 'get',
})

camel.definition = {
    methods: ["get","head"],
    url: '/parameter-names/{camelCase}/camel',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\ParameterNameController::camel
* @see workbench/app/Http/Controllers/ParameterNameController.php:7
* @route '/parameter-names/{camelCase}/camel'
*/
camel.url = (args: { camelCase: string | number } | [camelCase: string | number ] | string | number, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { camelCase: args }
    }

    if (Array.isArray(args)) {
        args = {
            camelCase: args[0],
        }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
        camelCase: args.camelCase,
    }

    return camel.definition.url
            .replace('{camelCase}', parsedArgs.camelCase.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\ParameterNameController::camel
* @see workbench/app/Http/Controllers/ParameterNameController.php:7
* @route '/parameter-names/{camelCase}/camel'
*/
camel.get = (args: { camelCase: string | number } | [camelCase: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: camel.url(args, options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\ParameterNameController::camel
* @see workbench/app/Http/Controllers/ParameterNameController.php:7
* @route '/parameter-names/{camelCase}/camel'
*/
camel.head = (args: { camelCase: string | number } | [camelCase: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: camel.url(args, options),
    method: 'head',
})

/**
* @see \App\Http\Controllers\ParameterNameController::camel
* @see workbench/app/Http/Controllers/ParameterNameController.php:7
* @route '/parameter-names/{camelCase}/camel'
*/
const camelForm = (args: { camelCase: string | number } | [camelCase: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: camel.url(args, options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\ParameterNameController::camel
* @see workbench/app/Http/Controllers/ParameterNameController.php:7
* @route '/parameter-names/{camelCase}/camel'
*/
camelForm.get = (args: { camelCase: string | number } | [camelCase: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: camel.url(args, options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\ParameterNameController::camel
* @see workbench/app/Http/Controllers/ParameterNameController.php:7
* @route '/parameter-names/{camelCase}/camel'
*/
camelForm.head = (args: { camelCase: string | number } | [camelCase: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: camel.url(args, {
        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
            _method: 'HEAD',
            ...(options?.query ?? options?.mergeQuery ?? {}),
        }
    }),
    method: 'get',
})

camel.form = camelForm

/**
* @see \App\Http\Controllers\ParameterNameController::studly
* @see workbench/app/Http/Controllers/ParameterNameController.php:12
* @route '/parameter-names/{StudlyCase}/studly'
*/
export const studly = (args: { StudlyCase: string | number } | [StudlyCase: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: studly.url(args, options),
    method: 'get',
})

studly.definition = {
    methods: ["get","head"],
    url: '/parameter-names/{StudlyCase}/studly',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\ParameterNameController::studly
* @see workbench/app/Http/Controllers/ParameterNameController.php:12
* @route '/parameter-names/{StudlyCase}/studly'
*/
studly.url = (args: { StudlyCase: string | number } | [StudlyCase: string | number ] | string | number, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { StudlyCase: args }
    }

    if (Array.isArray(args)) {
        args = {
            StudlyCase: args[0],
        }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
        StudlyCase: args.StudlyCase,
    }

    return studly.definition.url
            .replace('{StudlyCase}', parsedArgs.StudlyCase.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\ParameterNameController::studly
* @see workbench/app/Http/Controllers/ParameterNameController.php:12
* @route '/parameter-names/{StudlyCase}/studly'
*/
studly.get = (args: { StudlyCase: string | number } | [StudlyCase: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: studly.url(args, options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\ParameterNameController::studly
* @see workbench/app/Http/Controllers/ParameterNameController.php:12
* @route '/parameter-names/{StudlyCase}/studly'
*/
studly.head = (args: { StudlyCase: string | number } | [StudlyCase: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: studly.url(args, options),
    method: 'head',
})

/**
* @see \App\Http\Controllers\ParameterNameController::studly
* @see workbench/app/Http/Controllers/ParameterNameController.php:12
* @route '/parameter-names/{StudlyCase}/studly'
*/
const studlyForm = (args: { StudlyCase: string | number } | [StudlyCase: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: studly.url(args, options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\ParameterNameController::studly
* @see workbench/app/Http/Controllers/ParameterNameController.php:12
* @route '/parameter-names/{StudlyCase}/studly'
*/
studlyForm.get = (args: { StudlyCase: string | number } | [StudlyCase: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: studly.url(args, options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\ParameterNameController::studly
* @see workbench/app/Http/Controllers/ParameterNameController.php:12
* @route '/parameter-names/{StudlyCase}/studly'
*/
studlyForm.head = (args: { StudlyCase: string | number } | [StudlyCase: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: studly.url(args, {
        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
            _method: 'HEAD',
            ...(options?.query ?? options?.mergeQuery ?? {}),
        }
    }),
    method: 'get',
})

studly.form = studlyForm

/**
* @see \App\Http\Controllers\ParameterNameController::snake
* @see workbench/app/Http/Controllers/ParameterNameController.php:17
* @route '/parameter-names/{snake_case}/snake'
*/
export const snake = (args: { snake_case: string | number } | [snake_case: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: snake.url(args, options),
    method: 'get',
})

snake.definition = {
    methods: ["get","head"],
    url: '/parameter-names/{snake_case}/snake',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\ParameterNameController::snake
* @see workbench/app/Http/Controllers/ParameterNameController.php:17
* @route '/parameter-names/{snake_case}/snake'
*/
snake.url = (args: { snake_case: string | number } | [snake_case: string | number ] | string | number, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { snake_case: args }
    }

    if (Array.isArray(args)) {
        args = {
            snake_case: args[0],
        }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
        snake_case: args.snake_case,
    }

    return snake.definition.url
            .replace('{snake_case}', parsedArgs.snake_case.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\ParameterNameController::snake
* @see workbench/app/Http/Controllers/ParameterNameController.php:17
* @route '/parameter-names/{snake_case}/snake'
*/
snake.get = (args: { snake_case: string | number } | [snake_case: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: snake.url(args, options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\ParameterNameController::snake
* @see workbench/app/Http/Controllers/ParameterNameController.php:17
* @route '/parameter-names/{snake_case}/snake'
*/
snake.head = (args: { snake_case: string | number } | [snake_case: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: snake.url(args, options),
    method: 'head',
})

/**
* @see \App\Http\Controllers\ParameterNameController::snake
* @see workbench/app/Http/Controllers/ParameterNameController.php:17
* @route '/parameter-names/{snake_case}/snake'
*/
const snakeForm = (args: { snake_case: string | number } | [snake_case: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: snake.url(args, options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\ParameterNameController::snake
* @see workbench/app/Http/Controllers/ParameterNameController.php:17
* @route '/parameter-names/{snake_case}/snake'
*/
snakeForm.get = (args: { snake_case: string | number } | [snake_case: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: snake.url(args, options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\ParameterNameController::snake
* @see workbench/app/Http/Controllers/ParameterNameController.php:17
* @route '/parameter-names/{snake_case}/snake'
*/
snakeForm.head = (args: { snake_case: string | number } | [snake_case: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: snake.url(args, {
        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
            _method: 'HEAD',
            ...(options?.query ?? options?.mergeQuery ?? {}),
        }
    }),
    method: 'get',
})

snake.form = snakeForm

/**
* @see \App\Http\Controllers\ParameterNameController::screamingSnake
* @see workbench/app/Http/Controllers/ParameterNameController.php:22
* @route '/parameter-names/{SCREAMING_SNAKE_CASE}/screaming-snake'
*/
export const screamingSnake = (args: { SCREAMING_SNAKE_CASE: string | number } | [SCREAMING_SNAKE_CASE: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: screamingSnake.url(args, options),
    method: 'get',
})

screamingSnake.definition = {
    methods: ["get","head"],
    url: '/parameter-names/{SCREAMING_SNAKE_CASE}/screaming-snake',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\ParameterNameController::screamingSnake
* @see workbench/app/Http/Controllers/ParameterNameController.php:22
* @route '/parameter-names/{SCREAMING_SNAKE_CASE}/screaming-snake'
*/
screamingSnake.url = (args: { SCREAMING_SNAKE_CASE: string | number } | [SCREAMING_SNAKE_CASE: string | number ] | string | number, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { SCREAMING_SNAKE_CASE: args }
    }

    if (Array.isArray(args)) {
        args = {
            SCREAMING_SNAKE_CASE: args[0],
        }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
        SCREAMING_SNAKE_CASE: args.SCREAMING_SNAKE_CASE,
    }

    return screamingSnake.definition.url
            .replace('{SCREAMING_SNAKE_CASE}', parsedArgs.SCREAMING_SNAKE_CASE.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\ParameterNameController::screamingSnake
* @see workbench/app/Http/Controllers/ParameterNameController.php:22
* @route '/parameter-names/{SCREAMING_SNAKE_CASE}/screaming-snake'
*/
screamingSnake.get = (args: { SCREAMING_SNAKE_CASE: string | number } | [SCREAMING_SNAKE_CASE: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: screamingSnake.url(args, options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\ParameterNameController::screamingSnake
* @see workbench/app/Http/Controllers/ParameterNameController.php:22
* @route '/parameter-names/{SCREAMING_SNAKE_CASE}/screaming-snake'
*/
screamingSnake.head = (args: { SCREAMING_SNAKE_CASE: string | number } | [SCREAMING_SNAKE_CASE: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: screamingSnake.url(args, options),
    method: 'head',
})

/**
* @see \App\Http\Controllers\ParameterNameController::screamingSnake
* @see workbench/app/Http/Controllers/ParameterNameController.php:22
* @route '/parameter-names/{SCREAMING_SNAKE_CASE}/screaming-snake'
*/
const screamingSnakeForm = (args: { SCREAMING_SNAKE_CASE: string | number } | [SCREAMING_SNAKE_CASE: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: screamingSnake.url(args, options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\ParameterNameController::screamingSnake
* @see workbench/app/Http/Controllers/ParameterNameController.php:22
* @route '/parameter-names/{SCREAMING_SNAKE_CASE}/screaming-snake'
*/
screamingSnakeForm.get = (args: { SCREAMING_SNAKE_CASE: string | number } | [SCREAMING_SNAKE_CASE: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: screamingSnake.url(args, options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\ParameterNameController::screamingSnake
* @see workbench/app/Http/Controllers/ParameterNameController.php:22
* @route '/parameter-names/{SCREAMING_SNAKE_CASE}/screaming-snake'
*/
screamingSnakeForm.head = (args: { SCREAMING_SNAKE_CASE: string | number } | [SCREAMING_SNAKE_CASE: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: screamingSnake.url(args, {
        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
            _method: 'HEAD',
            ...(options?.query ?? options?.mergeQuery ?? {}),
        }
    }),
    method: 'get',
})

screamingSnake.form = screamingSnakeForm

const ParameterNameController = { camel, studly, snake, screamingSnake }

export default ParameterNameController