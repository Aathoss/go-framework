import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition, applyUrlDefaults } from './../../wayfinder'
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

const teams = {
    members: Object.assign(members, members),
}

export default teams