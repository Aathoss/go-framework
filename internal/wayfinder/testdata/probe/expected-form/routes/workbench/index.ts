import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition, applyUrlDefaults, validateParameters } from './../../wayfinder'
/**
* @see \Orchestra\Workbench\Http\Controllers\WorkbenchController::start
* @see vendor/orchestra/workbench/src/Http/Controllers/WorkbenchController.php:18
* @route '/_workbench'
*/
export const start = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: start.url(options),
    method: 'get',
})

start.definition = {
    methods: ["get","head"],
    url: '/_workbench',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \Orchestra\Workbench\Http\Controllers\WorkbenchController::start
* @see vendor/orchestra/workbench/src/Http/Controllers/WorkbenchController.php:18
* @route '/_workbench'
*/
start.url = (options?: RouteQueryOptions) => {
    return start.definition.url + queryParams(options)
}

/**
* @see \Orchestra\Workbench\Http\Controllers\WorkbenchController::start
* @see vendor/orchestra/workbench/src/Http/Controllers/WorkbenchController.php:18
* @route '/_workbench'
*/
start.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: start.url(options),
    method: 'get',
})

/**
* @see \Orchestra\Workbench\Http\Controllers\WorkbenchController::start
* @see vendor/orchestra/workbench/src/Http/Controllers/WorkbenchController.php:18
* @route '/_workbench'
*/
start.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: start.url(options),
    method: 'head',
})

/**
* @see \Orchestra\Workbench\Http\Controllers\WorkbenchController::start
* @see vendor/orchestra/workbench/src/Http/Controllers/WorkbenchController.php:18
* @route '/_workbench'
*/
const startForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: start.url(options),
    method: 'get',
})

/**
* @see \Orchestra\Workbench\Http\Controllers\WorkbenchController::start
* @see vendor/orchestra/workbench/src/Http/Controllers/WorkbenchController.php:18
* @route '/_workbench'
*/
startForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: start.url(options),
    method: 'get',
})

/**
* @see \Orchestra\Workbench\Http\Controllers\WorkbenchController::start
* @see vendor/orchestra/workbench/src/Http/Controllers/WorkbenchController.php:18
* @route '/_workbench'
*/
startForm.head = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: start.url({
        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
            _method: 'HEAD',
            ...(options?.query ?? options?.mergeQuery ?? {}),
        }
    }),
    method: 'get',
})

start.form = startForm

/**
* @see \Orchestra\Workbench\Http\Controllers\WorkbenchController::login
* @see vendor/orchestra/workbench/src/Http/Controllers/WorkbenchController.php:60
* @route '/_workbench/login/{userId}/{guard?}'
*/
export const login = (args: { userId: string | number, guard?: string | number } | [userId: string | number, guard: string | number ], options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: login.url(args, options),
    method: 'get',
})

login.definition = {
    methods: ["get","head"],
    url: '/_workbench/login/{userId}/{guard?}',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \Orchestra\Workbench\Http\Controllers\WorkbenchController::login
* @see vendor/orchestra/workbench/src/Http/Controllers/WorkbenchController.php:60
* @route '/_workbench/login/{userId}/{guard?}'
*/
login.url = (args: { userId: string | number, guard?: string | number } | [userId: string | number, guard: string | number ], options?: RouteQueryOptions) => {
    if (Array.isArray(args)) {
        args = {
            userId: args[0],
            guard: args[1],
        }
    }

    args = applyUrlDefaults(args)

    validateParameters(args, [
        "guard",
    ])

    const parsedArgs = {
        userId: args.userId,
        guard: args.guard,
    }

    return login.definition.url
            .replace('{userId}', parsedArgs.userId.toString())
            .replace('{guard?}', parsedArgs.guard?.toString() ?? '')
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \Orchestra\Workbench\Http\Controllers\WorkbenchController::login
* @see vendor/orchestra/workbench/src/Http/Controllers/WorkbenchController.php:60
* @route '/_workbench/login/{userId}/{guard?}'
*/
login.get = (args: { userId: string | number, guard?: string | number } | [userId: string | number, guard: string | number ], options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: login.url(args, options),
    method: 'get',
})

/**
* @see \Orchestra\Workbench\Http\Controllers\WorkbenchController::login
* @see vendor/orchestra/workbench/src/Http/Controllers/WorkbenchController.php:60
* @route '/_workbench/login/{userId}/{guard?}'
*/
login.head = (args: { userId: string | number, guard?: string | number } | [userId: string | number, guard: string | number ], options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: login.url(args, options),
    method: 'head',
})

/**
* @see \Orchestra\Workbench\Http\Controllers\WorkbenchController::login
* @see vendor/orchestra/workbench/src/Http/Controllers/WorkbenchController.php:60
* @route '/_workbench/login/{userId}/{guard?}'
*/
const loginForm = (args: { userId: string | number, guard?: string | number } | [userId: string | number, guard: string | number ], options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: login.url(args, options),
    method: 'get',
})

/**
* @see \Orchestra\Workbench\Http\Controllers\WorkbenchController::login
* @see vendor/orchestra/workbench/src/Http/Controllers/WorkbenchController.php:60
* @route '/_workbench/login/{userId}/{guard?}'
*/
loginForm.get = (args: { userId: string | number, guard?: string | number } | [userId: string | number, guard: string | number ], options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: login.url(args, options),
    method: 'get',
})

/**
* @see \Orchestra\Workbench\Http\Controllers\WorkbenchController::login
* @see vendor/orchestra/workbench/src/Http/Controllers/WorkbenchController.php:60
* @route '/_workbench/login/{userId}/{guard?}'
*/
loginForm.head = (args: { userId: string | number, guard?: string | number } | [userId: string | number, guard: string | number ], options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: login.url(args, {
        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
            _method: 'HEAD',
            ...(options?.query ?? options?.mergeQuery ?? {}),
        }
    }),
    method: 'get',
})

login.form = loginForm

/**
* @see \Orchestra\Workbench\Http\Controllers\WorkbenchController::logout
* @see vendor/orchestra/workbench/src/Http/Controllers/WorkbenchController.php:84
* @route '/_workbench/logout/{guard?}'
*/
export const logout = (args?: { guard?: string | number } | [guard: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: logout.url(args, options),
    method: 'get',
})

logout.definition = {
    methods: ["get","head"],
    url: '/_workbench/logout/{guard?}',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \Orchestra\Workbench\Http\Controllers\WorkbenchController::logout
* @see vendor/orchestra/workbench/src/Http/Controllers/WorkbenchController.php:84
* @route '/_workbench/logout/{guard?}'
*/
logout.url = (args?: { guard?: string | number } | [guard: string | number ] | string | number, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { guard: args }
    }

    if (Array.isArray(args)) {
        args = {
            guard: args[0],
        }
    }

    args = applyUrlDefaults(args)

    validateParameters(args, [
        "guard",
    ])

    const parsedArgs = {
        guard: args?.guard,
    }

    return logout.definition.url
            .replace('{guard?}', parsedArgs.guard?.toString() ?? '')
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \Orchestra\Workbench\Http\Controllers\WorkbenchController::logout
* @see vendor/orchestra/workbench/src/Http/Controllers/WorkbenchController.php:84
* @route '/_workbench/logout/{guard?}'
*/
logout.get = (args?: { guard?: string | number } | [guard: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: logout.url(args, options),
    method: 'get',
})

/**
* @see \Orchestra\Workbench\Http\Controllers\WorkbenchController::logout
* @see vendor/orchestra/workbench/src/Http/Controllers/WorkbenchController.php:84
* @route '/_workbench/logout/{guard?}'
*/
logout.head = (args?: { guard?: string | number } | [guard: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: logout.url(args, options),
    method: 'head',
})

/**
* @see \Orchestra\Workbench\Http\Controllers\WorkbenchController::logout
* @see vendor/orchestra/workbench/src/Http/Controllers/WorkbenchController.php:84
* @route '/_workbench/logout/{guard?}'
*/
const logoutForm = (args?: { guard?: string | number } | [guard: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: logout.url(args, options),
    method: 'get',
})

/**
* @see \Orchestra\Workbench\Http\Controllers\WorkbenchController::logout
* @see vendor/orchestra/workbench/src/Http/Controllers/WorkbenchController.php:84
* @route '/_workbench/logout/{guard?}'
*/
logoutForm.get = (args?: { guard?: string | number } | [guard: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: logout.url(args, options),
    method: 'get',
})

/**
* @see \Orchestra\Workbench\Http\Controllers\WorkbenchController::logout
* @see vendor/orchestra/workbench/src/Http/Controllers/WorkbenchController.php:84
* @route '/_workbench/logout/{guard?}'
*/
logoutForm.head = (args?: { guard?: string | number } | [guard: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: logout.url(args, {
        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
            _method: 'HEAD',
            ...(options?.query ?? options?.mergeQuery ?? {}),
        }
    }),
    method: 'get',
})

logout.form = logoutForm

/**
* @see \Orchestra\Workbench\Http\Controllers\WorkbenchController::user
* @see vendor/orchestra/workbench/src/Http/Controllers/WorkbenchController.php:39
* @route '/_workbench/user/{guard?}'
*/
export const user = (args?: { guard?: string | number } | [guard: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: user.url(args, options),
    method: 'get',
})

user.definition = {
    methods: ["get","head"],
    url: '/_workbench/user/{guard?}',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \Orchestra\Workbench\Http\Controllers\WorkbenchController::user
* @see vendor/orchestra/workbench/src/Http/Controllers/WorkbenchController.php:39
* @route '/_workbench/user/{guard?}'
*/
user.url = (args?: { guard?: string | number } | [guard: string | number ] | string | number, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { guard: args }
    }

    if (Array.isArray(args)) {
        args = {
            guard: args[0],
        }
    }

    args = applyUrlDefaults(args)

    validateParameters(args, [
        "guard",
    ])

    const parsedArgs = {
        guard: args?.guard,
    }

    return user.definition.url
            .replace('{guard?}', parsedArgs.guard?.toString() ?? '')
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \Orchestra\Workbench\Http\Controllers\WorkbenchController::user
* @see vendor/orchestra/workbench/src/Http/Controllers/WorkbenchController.php:39
* @route '/_workbench/user/{guard?}'
*/
user.get = (args?: { guard?: string | number } | [guard: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: user.url(args, options),
    method: 'get',
})

/**
* @see \Orchestra\Workbench\Http\Controllers\WorkbenchController::user
* @see vendor/orchestra/workbench/src/Http/Controllers/WorkbenchController.php:39
* @route '/_workbench/user/{guard?}'
*/
user.head = (args?: { guard?: string | number } | [guard: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: user.url(args, options),
    method: 'head',
})

/**
* @see \Orchestra\Workbench\Http\Controllers\WorkbenchController::user
* @see vendor/orchestra/workbench/src/Http/Controllers/WorkbenchController.php:39
* @route '/_workbench/user/{guard?}'
*/
const userForm = (args?: { guard?: string | number } | [guard: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: user.url(args, options),
    method: 'get',
})

/**
* @see \Orchestra\Workbench\Http\Controllers\WorkbenchController::user
* @see vendor/orchestra/workbench/src/Http/Controllers/WorkbenchController.php:39
* @route '/_workbench/user/{guard?}'
*/
userForm.get = (args?: { guard?: string | number } | [guard: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: user.url(args, options),
    method: 'get',
})

/**
* @see \Orchestra\Workbench\Http\Controllers\WorkbenchController::user
* @see vendor/orchestra/workbench/src/Http/Controllers/WorkbenchController.php:39
* @route '/_workbench/user/{guard?}'
*/
userForm.head = (args?: { guard?: string | number } | [guard: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: user.url(args, {
        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
            _method: 'HEAD',
            ...(options?.query ?? options?.mergeQuery ?? {}),
        }
    }),
    method: 'get',
})

user.form = userForm

const workbench = {
    start: Object.assign(start, start),
    login: Object.assign(login, login),
    logout: Object.assign(logout, logout),
    user: Object.assign(user, user),
}

export default workbench