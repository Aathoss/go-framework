import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition, applyUrlDefaults, validateParameters } from './../../../../wayfinder'
/**
* @see \App\Http\Controllers\ZzProbeController::members
* @see workbench/app/Http/Controllers/ZzProbeController.php:7
* @route '/teams/{team}/members/{member}'
*/
export const members = (args: { team: string | number | { slug: string | number }, member: string | number | { uuid: string | number } } | [team: string | number | { slug: string | number }, member: string | number | { uuid: string | number } ], options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: members.url(args, options),
    method: 'get',
})

members.definition = {
    methods: ["get","head"],
    url: '/teams/{team}/members/{member}',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\ZzProbeController::members
* @see workbench/app/Http/Controllers/ZzProbeController.php:7
* @route '/teams/{team}/members/{member}'
*/
members.url = (args: { team: string | number | { slug: string | number }, member: string | number | { uuid: string | number } } | [team: string | number | { slug: string | number }, member: string | number | { uuid: string | number } ], options?: RouteQueryOptions) => {
    if (Array.isArray(args)) {
        args = {
            team: args[0],
            member: args[1],
        }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
        team: typeof args.team === 'object'
        ? args.team.slug
        : args.team,
        member: typeof args.member === 'object'
        ? args.member.uuid
        : args.member,
    }

    return members.definition.url
            .replace('{team}', parsedArgs.team.toString())
            .replace('{member}', parsedArgs.member.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\ZzProbeController::members
* @see workbench/app/Http/Controllers/ZzProbeController.php:7
* @route '/teams/{team}/members/{member}'
*/
members.get = (args: { team: string | number | { slug: string | number }, member: string | number | { uuid: string | number } } | [team: string | number | { slug: string | number }, member: string | number | { uuid: string | number } ], options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: members.url(args, options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\ZzProbeController::members
* @see workbench/app/Http/Controllers/ZzProbeController.php:7
* @route '/teams/{team}/members/{member}'
*/
members.head = (args: { team: string | number | { slug: string | number }, member: string | number | { uuid: string | number } } | [team: string | number | { slug: string | number }, member: string | number | { uuid: string | number } ], options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: members.url(args, options),
    method: 'head',
})

/**
* @see \App\Http\Controllers\ZzProbeController::members
* @see workbench/app/Http/Controllers/ZzProbeController.php:7
* @route '/teams/{team}/members/{member}'
*/
const membersForm = (args: { team: string | number | { slug: string | number }, member: string | number | { uuid: string | number } } | [team: string | number | { slug: string | number }, member: string | number | { uuid: string | number } ], options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: members.url(args, options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\ZzProbeController::members
* @see workbench/app/Http/Controllers/ZzProbeController.php:7
* @route '/teams/{team}/members/{member}'
*/
membersForm.get = (args: { team: string | number | { slug: string | number }, member: string | number | { uuid: string | number } } | [team: string | number | { slug: string | number }, member: string | number | { uuid: string | number } ], options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: members.url(args, options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\ZzProbeController::members
* @see workbench/app/Http/Controllers/ZzProbeController.php:7
* @route '/teams/{team}/members/{member}'
*/
membersForm.head = (args: { team: string | number | { slug: string | number }, member: string | number | { uuid: string | number } } | [team: string | number | { slug: string | number }, member: string | number | { uuid: string | number } ], options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: members.url(args, {
        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
            _method: 'HEAD',
            ...(options?.query ?? options?.mergeQuery ?? {}),
        }
    }),
    method: 'get',
})

members.form = membersForm

/**
* @see \App\Http\Controllers\ZzProbeController::localized
* @see workbench/app/Http/Controllers/ZzProbeController.php:8
* @param locale - Default: 'en'
* @route '/l/{locale?}/x/{page?}'
*/
export const localized = (args?: { locale?: string | number | { code: string | number }, page?: string | number } | [locale: string | number | { code: string | number }, page: string | number ], options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: localized.url(args, options),
    method: 'get',
})

localized.definition = {
    methods: ["get","head"],
    url: '/l/{locale?}/x/{page?}',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\ZzProbeController::localized
* @see workbench/app/Http/Controllers/ZzProbeController.php:8
* @param locale - Default: 'en'
* @route '/l/{locale?}/x/{page?}'
*/
localized.url = (args?: { locale?: string | number | { code: string | number }, page?: string | number } | [locale: string | number | { code: string | number }, page: string | number ], options?: RouteQueryOptions) => {
    if (Array.isArray(args)) {
        args = {
            locale: args[0],
            page: args[1],
        }
    }

    args = applyUrlDefaults(args)

    validateParameters(args, [
        "locale",
        "page",
    ])

    const parsedArgs = {
        locale: (typeof args?.locale === 'object'
        ? args.locale.code
        : args?.locale) ?? 'en',
        page: args?.page,
    }

    return localized.definition.url
            .replace('{locale?}', parsedArgs.locale?.toString() ?? '')
            .replace('{page?}', parsedArgs.page?.toString() ?? '')
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\ZzProbeController::localized
* @see workbench/app/Http/Controllers/ZzProbeController.php:8
* @param locale - Default: 'en'
* @route '/l/{locale?}/x/{page?}'
*/
localized.get = (args?: { locale?: string | number | { code: string | number }, page?: string | number } | [locale: string | number | { code: string | number }, page: string | number ], options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: localized.url(args, options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\ZzProbeController::localized
* @see workbench/app/Http/Controllers/ZzProbeController.php:8
* @param locale - Default: 'en'
* @route '/l/{locale?}/x/{page?}'
*/
localized.head = (args?: { locale?: string | number | { code: string | number }, page?: string | number } | [locale: string | number | { code: string | number }, page: string | number ], options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: localized.url(args, options),
    method: 'head',
})

/**
* @see \App\Http\Controllers\ZzProbeController::localized
* @see workbench/app/Http/Controllers/ZzProbeController.php:8
* @param locale - Default: 'en'
* @route '/l/{locale?}/x/{page?}'
*/
const localizedForm = (args?: { locale?: string | number | { code: string | number }, page?: string | number } | [locale: string | number | { code: string | number }, page: string | number ], options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: localized.url(args, options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\ZzProbeController::localized
* @see workbench/app/Http/Controllers/ZzProbeController.php:8
* @param locale - Default: 'en'
* @route '/l/{locale?}/x/{page?}'
*/
localizedForm.get = (args?: { locale?: string | number | { code: string | number }, page?: string | number } | [locale: string | number | { code: string | number }, page: string | number ], options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: localized.url(args, options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\ZzProbeController::localized
* @see workbench/app/Http/Controllers/ZzProbeController.php:8
* @param locale - Default: 'en'
* @route '/l/{locale?}/x/{page?}'
*/
localizedForm.head = (args?: { locale?: string | number | { code: string | number }, page?: string | number } | [locale: string | number | { code: string | number }, page: string | number ], options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: localized.url(args, {
        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
            _method: 'HEAD',
            ...(options?.query ?? options?.mergeQuery ?? {}),
        }
    }),
    method: 'get',
})

localized.form = localizedForm

/**
* @see \App\Http\Controllers\ZzProbeController::args
* @see workbench/app/Http/Controllers/ZzProbeController.php:9
* @route '/args-1/{a}'
*/
const argsf95ee1723142ef604e2a85351dddc5c6 = (routeArgs: { a: string | number } | [a: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: argsf95ee1723142ef604e2a85351dddc5c6.url(routeArgs, options),
    method: 'get',
})

argsf95ee1723142ef604e2a85351dddc5c6.definition = {
    methods: ["get","head"],
    url: '/args-1/{a}',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\ZzProbeController::args
* @see workbench/app/Http/Controllers/ZzProbeController.php:9
* @route '/args-1/{a}'
*/
argsf95ee1723142ef604e2a85351dddc5c6.url = (routeArgs: { a: string | number } | [a: string | number ] | string | number, options?: RouteQueryOptions) => {
    if (typeof routeArgs === 'string' || typeof routeArgs === 'number') {
        routeArgs = { a: routeArgs }
    }

    if (Array.isArray(routeArgs)) {
        routeArgs = {
            a: routeArgs[0],
        }
    }

    routeArgs = applyUrlDefaults(routeArgs)

    const parsedArgs = {
        a: routeArgs.a,
    }

    return argsf95ee1723142ef604e2a85351dddc5c6.definition.url
            .replace('{a}', parsedArgs.a.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\ZzProbeController::args
* @see workbench/app/Http/Controllers/ZzProbeController.php:9
* @route '/args-1/{a}'
*/
argsf95ee1723142ef604e2a85351dddc5c6.get = (routeArgs: { a: string | number } | [a: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: argsf95ee1723142ef604e2a85351dddc5c6.url(routeArgs, options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\ZzProbeController::args
* @see workbench/app/Http/Controllers/ZzProbeController.php:9
* @route '/args-1/{a}'
*/
argsf95ee1723142ef604e2a85351dddc5c6.head = (routeArgs: { a: string | number } | [a: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: argsf95ee1723142ef604e2a85351dddc5c6.url(routeArgs, options),
    method: 'head',
})

/**
* @see \App\Http\Controllers\ZzProbeController::args
* @see workbench/app/Http/Controllers/ZzProbeController.php:9
* @route '/args-1/{a}'
*/
const argsf95ee1723142ef604e2a85351dddc5c6Form = (routeArgs: { a: string | number } | [a: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: argsf95ee1723142ef604e2a85351dddc5c6.url(
    routeArgs,
    options
   ),
    method: 'get',
})

/**
* @see \App\Http\Controllers\ZzProbeController::args
* @see workbench/app/Http/Controllers/ZzProbeController.php:9
* @route '/args-1/{a}'
*/
argsf95ee1723142ef604e2a85351dddc5c6Form.get = (routeArgs: { a: string | number } | [a: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: argsf95ee1723142ef604e2a85351dddc5c6.url(
    routeArgs,
    options
   ),
    method: 'get',
})

/**
* @see \App\Http\Controllers\ZzProbeController::args
* @see workbench/app/Http/Controllers/ZzProbeController.php:9
* @route '/args-1/{a}'
*/
argsf95ee1723142ef604e2a85351dddc5c6Form.head = (routeArgs: { a: string | number } | [a: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: argsf95ee1723142ef604e2a85351dddc5c6.url(
    routeArgs,
    {
        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
            _method: 'HEAD',
            ...(options?.query ?? options?.mergeQuery ?? {}),
        }
    }),
    method: 'get',
})

argsf95ee1723142ef604e2a85351dddc5c6.form = argsf95ee1723142ef604e2a85351dddc5c6Form
/**
* @see \App\Http\Controllers\ZzProbeController::args
* @see workbench/app/Http/Controllers/ZzProbeController.php:9
* @route '/args-2'
*/
const args5292ef0f1310645f6a58918178894086 = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: args5292ef0f1310645f6a58918178894086.url(options),
    method: 'post',
})

args5292ef0f1310645f6a58918178894086.definition = {
    methods: ["post"],
    url: '/args-2',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\ZzProbeController::args
* @see workbench/app/Http/Controllers/ZzProbeController.php:9
* @route '/args-2'
*/
args5292ef0f1310645f6a58918178894086.url = (options?: RouteQueryOptions) => {
    return args5292ef0f1310645f6a58918178894086.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\ZzProbeController::args
* @see workbench/app/Http/Controllers/ZzProbeController.php:9
* @route '/args-2'
*/
args5292ef0f1310645f6a58918178894086.post = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: args5292ef0f1310645f6a58918178894086.url(options),
    method: 'post',
})

/**
* @see \App\Http\Controllers\ZzProbeController::args
* @see workbench/app/Http/Controllers/ZzProbeController.php:9
* @route '/args-2'
*/
const args5292ef0f1310645f6a58918178894086Form = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: args5292ef0f1310645f6a58918178894086.url(options),
    method: 'post',
})

/**
* @see \App\Http\Controllers\ZzProbeController::args
* @see workbench/app/Http/Controllers/ZzProbeController.php:9
* @route '/args-2'
*/
args5292ef0f1310645f6a58918178894086Form.post = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: args5292ef0f1310645f6a58918178894086.url(options),
    method: 'post',
})

args5292ef0f1310645f6a58918178894086.form = args5292ef0f1310645f6a58918178894086Form

/**
* Multiple routes resolve to \App\Http\Controllers\ZzProbeController::args, so this export is a
* dictionary keyed by URI rather than a callable, with the verbs prefixed where two routes share a URI.
* Call a specific route with `args['<key>'](...)`, or import the route by name from your
* generated `routes/` directory.
*/
export const args = {
    '/args-1/{a}': argsf95ee1723142ef604e2a85351dddc5c6,
    '/args-2': args5292ef0f1310645f6a58918178894086,
}

/**
* @see \App\Http\Controllers\ZzProbeController::options
* @see workbench/app/Http/Controllers/ZzProbeController.php:10
* @route '/opts'
*/
export const options = (routeOptions?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: options.url(routeOptions),
    method: 'get',
})

options.definition = {
    methods: ["get","head"],
    url: '/opts',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\ZzProbeController::options
* @see workbench/app/Http/Controllers/ZzProbeController.php:10
* @route '/opts'
*/
options.url = (routeOptions?: RouteQueryOptions) => {
    return options.definition.url
    + queryParams(routeOptions)
}

/**
* @see \App\Http\Controllers\ZzProbeController::options
* @see workbench/app/Http/Controllers/ZzProbeController.php:10
* @route '/opts'
*/
options.get = (routeOptions?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: options.url(routeOptions),
    method: 'get',
})

/**
* @see \App\Http\Controllers\ZzProbeController::options
* @see workbench/app/Http/Controllers/ZzProbeController.php:10
* @route '/opts'
*/
options.head = (routeOptions?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: options.url(routeOptions),
    method: 'head',
})

/**
* @see \App\Http\Controllers\ZzProbeController::options
* @see workbench/app/Http/Controllers/ZzProbeController.php:10
* @route '/opts'
*/
const optionsForm = (routeOptions?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: options.url(

    routeOptions
   ),
    method: 'get',
})

/**
* @see \App\Http\Controllers\ZzProbeController::options
* @see workbench/app/Http/Controllers/ZzProbeController.php:10
* @route '/opts'
*/
optionsForm.get = (routeOptions?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: options.url(

    routeOptions
   ),
    method: 'get',
})

/**
* @see \App\Http\Controllers\ZzProbeController::options
* @see workbench/app/Http/Controllers/ZzProbeController.php:10
* @route '/opts'
*/
optionsForm.head = (routeOptions?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: options.url({
        [routeOptions?.mergeQuery ? 'mergeQuery' : 'query']: {
            _method: 'HEAD',
            ...(routeOptions?.query ?? routeOptions?.mergeQuery ?? {}),
        }
    }),
    method: 'get',
})

options.form = optionsForm

/**
* @see \App\Http\Controllers\ZzProbeController::__invoke
* @see workbench/app/Http/Controllers/ZzProbeController.php:11
* @route '/inv'
*/
const ZzProbeController37af1a986bfa2bbc65e1468370b4ad43 = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: ZzProbeController37af1a986bfa2bbc65e1468370b4ad43.url(options),
    method: 'get',
})

ZzProbeController37af1a986bfa2bbc65e1468370b4ad43.definition = {
    methods: ["get","head"],
    url: '/inv',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\ZzProbeController::__invoke
* @see workbench/app/Http/Controllers/ZzProbeController.php:11
* @route '/inv'
*/
ZzProbeController37af1a986bfa2bbc65e1468370b4ad43.url = (options?: RouteQueryOptions) => {
    return ZzProbeController37af1a986bfa2bbc65e1468370b4ad43.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\ZzProbeController::__invoke
* @see workbench/app/Http/Controllers/ZzProbeController.php:11
* @route '/inv'
*/
ZzProbeController37af1a986bfa2bbc65e1468370b4ad43.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: ZzProbeController37af1a986bfa2bbc65e1468370b4ad43.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\ZzProbeController::__invoke
* @see workbench/app/Http/Controllers/ZzProbeController.php:11
* @route '/inv'
*/
ZzProbeController37af1a986bfa2bbc65e1468370b4ad43.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: ZzProbeController37af1a986bfa2bbc65e1468370b4ad43.url(options),
    method: 'head',
})

/**
* @see \App\Http\Controllers\ZzProbeController::__invoke
* @see workbench/app/Http/Controllers/ZzProbeController.php:11
* @route '/inv'
*/
const ZzProbeController37af1a986bfa2bbc65e1468370b4ad43Form = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: ZzProbeController37af1a986bfa2bbc65e1468370b4ad43.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\ZzProbeController::__invoke
* @see workbench/app/Http/Controllers/ZzProbeController.php:11
* @route '/inv'
*/
ZzProbeController37af1a986bfa2bbc65e1468370b4ad43Form.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: ZzProbeController37af1a986bfa2bbc65e1468370b4ad43.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\ZzProbeController::__invoke
* @see workbench/app/Http/Controllers/ZzProbeController.php:11
* @route '/inv'
*/
ZzProbeController37af1a986bfa2bbc65e1468370b4ad43Form.head = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: ZzProbeController37af1a986bfa2bbc65e1468370b4ad43.url({
        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
            _method: 'HEAD',
            ...(options?.query ?? options?.mergeQuery ?? {}),
        }
    }),
    method: 'get',
})

ZzProbeController37af1a986bfa2bbc65e1468370b4ad43.form = ZzProbeController37af1a986bfa2bbc65e1468370b4ad43Form
/**
* @see \App\Http\Controllers\ZzProbeController::__invoke
* @see workbench/app/Http/Controllers/ZzProbeController.php:11
* @route '/inv'
*/
const ZzProbeControllerba61da6d210eee593edb92e6c696cad9 = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: ZzProbeControllerba61da6d210eee593edb92e6c696cad9.url(options),
    method: 'post',
})

ZzProbeControllerba61da6d210eee593edb92e6c696cad9.definition = {
    methods: ["post"],
    url: '/inv',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\ZzProbeController::__invoke
* @see workbench/app/Http/Controllers/ZzProbeController.php:11
* @route '/inv'
*/
ZzProbeControllerba61da6d210eee593edb92e6c696cad9.url = (options?: RouteQueryOptions) => {
    return ZzProbeControllerba61da6d210eee593edb92e6c696cad9.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\ZzProbeController::__invoke
* @see workbench/app/Http/Controllers/ZzProbeController.php:11
* @route '/inv'
*/
ZzProbeControllerba61da6d210eee593edb92e6c696cad9.post = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: ZzProbeControllerba61da6d210eee593edb92e6c696cad9.url(options),
    method: 'post',
})

/**
* @see \App\Http\Controllers\ZzProbeController::__invoke
* @see workbench/app/Http/Controllers/ZzProbeController.php:11
* @route '/inv'
*/
const ZzProbeControllerba61da6d210eee593edb92e6c696cad9Form = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: ZzProbeControllerba61da6d210eee593edb92e6c696cad9.url(options),
    method: 'post',
})

/**
* @see \App\Http\Controllers\ZzProbeController::__invoke
* @see workbench/app/Http/Controllers/ZzProbeController.php:11
* @route '/inv'
*/
ZzProbeControllerba61da6d210eee593edb92e6c696cad9Form.post = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: ZzProbeControllerba61da6d210eee593edb92e6c696cad9.url(options),
    method: 'post',
})

ZzProbeControllerba61da6d210eee593edb92e6c696cad9.form = ZzProbeControllerba61da6d210eee593edb92e6c696cad9Form

/**
* Multiple routes resolve to \App\Http\Controllers\ZzProbeController::ZzProbeController, so this export is a
* dictionary keyed by URI rather than a callable, with the verbs prefixed where two routes share a URI.
* Call a specific route with `ZzProbeController['<key>'](...)`, or import the route by name from your
* generated `routes/` directory.
*/
const ZzProbeController = {
    'get /inv': ZzProbeController37af1a986bfa2bbc65e1468370b4ad43,
    'post /inv': ZzProbeControllerba61da6d210eee593edb92e6c696cad9,
}

/**
* @see \App\Http\Controllers\ZzProbeController::extra
* @see workbench/app/Http/Controllers/ZzProbeController.php:12
* @route '/inv/extra'
*/
export const extra = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: extra.url(options),
    method: 'get',
})

extra.definition = {
    methods: ["get","head"],
    url: '/inv/extra',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\ZzProbeController::extra
* @see workbench/app/Http/Controllers/ZzProbeController.php:12
* @route '/inv/extra'
*/
extra.url = (options?: RouteQueryOptions) => {
    return extra.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\ZzProbeController::extra
* @see workbench/app/Http/Controllers/ZzProbeController.php:12
* @route '/inv/extra'
*/
extra.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: extra.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\ZzProbeController::extra
* @see workbench/app/Http/Controllers/ZzProbeController.php:12
* @route '/inv/extra'
*/
extra.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: extra.url(options),
    method: 'head',
})

/**
* @see \App\Http\Controllers\ZzProbeController::extra
* @see workbench/app/Http/Controllers/ZzProbeController.php:12
* @route '/inv/extra'
*/
const extraForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: extra.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\ZzProbeController::extra
* @see workbench/app/Http/Controllers/ZzProbeController.php:12
* @route '/inv/extra'
*/
extraForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: extra.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\ZzProbeController::extra
* @see workbench/app/Http/Controllers/ZzProbeController.php:12
* @route '/inv/extra'
*/
extraForm.head = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: extra.url({
        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
            _method: 'HEAD',
            ...(options?.query ?? options?.mergeQuery ?? {}),
        }
    }),
    method: 'get',
})

extra.form = extraForm

ZzProbeController.members = members
ZzProbeController.localized = localized
ZzProbeController.args = args
ZzProbeController.options = options
ZzProbeController.extra = extra

export default ZzProbeController