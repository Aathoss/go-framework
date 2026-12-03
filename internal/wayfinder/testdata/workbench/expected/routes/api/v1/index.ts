import { queryParams, type RouteQueryOptions, type RouteDefinition } from './../../../wayfinder'
import taskStatus from './task-status'
/**
* @see workbench/routes/web.php:105
* @route '/api/v1/tasks'
*/
export const tasks = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: tasks.url(options),
    method: 'get',
})

tasks.definition = {
    methods: ["get","head"],
    url: '/api/v1/tasks',
} satisfies RouteDefinition<["get","head"]>

/**
* @see workbench/routes/web.php:105
* @route '/api/v1/tasks'
*/
tasks.url = (options?: RouteQueryOptions) => {
    return tasks.definition.url + queryParams(options)
}

/**
* @see workbench/routes/web.php:105
* @route '/api/v1/tasks'
*/
tasks.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: tasks.url(options),
    method: 'get',
})

/**
* @see workbench/routes/web.php:105
* @route '/api/v1/tasks'
*/
tasks.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: tasks.url(options),
    method: 'head',
})

const v1 = {
    tasks: Object.assign(tasks, tasks),
    taskStatus: Object.assign(taskStatus, taskStatus),
}

export default v1