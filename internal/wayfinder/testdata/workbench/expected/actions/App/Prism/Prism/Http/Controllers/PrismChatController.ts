import { queryParams, type RouteQueryOptions, type RouteDefinition } from './../../../../../../wayfinder'
/**
* @see \App\Prism\Prism\Http\Controllers\PrismChatController::index
* @see workbench/app/Prism/Prism/Http/Controllers/PrismChatController.php:7
* @route '/prism/chat'
*/
export const index = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
})

index.definition = {
    methods: ["get","head"],
    url: '/prism/chat',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Prism\Prism\Http\Controllers\PrismChatController::index
* @see workbench/app/Prism/Prism/Http/Controllers/PrismChatController.php:7
* @route '/prism/chat'
*/
index.url = (options?: RouteQueryOptions) => {
    return index.definition.url + queryParams(options)
}

/**
* @see \App\Prism\Prism\Http\Controllers\PrismChatController::index
* @see workbench/app/Prism/Prism/Http/Controllers/PrismChatController.php:7
* @route '/prism/chat'
*/
index.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
})

/**
* @see \App\Prism\Prism\Http\Controllers\PrismChatController::index
* @see workbench/app/Prism/Prism/Http/Controllers/PrismChatController.php:7
* @route '/prism/chat'
*/
index.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: index.url(options),
    method: 'head',
})

const PrismChatController = { index }

export default PrismChatController