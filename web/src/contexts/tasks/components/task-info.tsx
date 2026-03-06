import { CalendarIcon } from 'lucide-react'
import { format } from 'date-fns'

import { Text } from '../../../components/ui/text'
import Divider from '../../../components/ui/divider'
import Skeleton from '../../../components/ui/skeleton'

import type { Task } from '../models/task'

interface TaskInfoProps {
  task: Task
  isLoadingTask: boolean
}

export function TaskInfo({ task, isLoadingTask }: TaskInfoProps) {
  if (isLoadingTask) {
    return (
      <div className="p-5 rounded-md border border-gray-300 dark:border-zinc-800">
        <div className="mb-3 space-y-2">
          <Skeleton className="w-3/4 h-6" />
          <div className="flex flex-wrap gap-2 mt-2">
            <Skeleton className="w-16 h-6" />
            <Skeleton className="w-16 h-6" />
            <Skeleton className="w-20 h-6" />
          </div>
        </div>

        <Skeleton className="w-full h-4 mb-2" />
        <Divider className="my-3" />

        <div className="grid grid-cols-1 sm:grid-cols-2 items-center gap-3">
          <div className="flex items-center gap-2">
            <Skeleton className="size-5" rounded="full" />
            <Skeleton className="w-24 h-4" />
          </div>
          <Skeleton className="w-28 h-4" />
        </div>
      </div>
    )
  }

  return (
    <div className="p-5 rounded-md bg-white dark:bg-zinc-900 border border-gray-300 dark:border-zinc-800">
      <div className="mb-3">
        <Text
          as="h1"
          className="text-lg font-medium text-gray-900 dark:text-zinc-100"
        >
          {task.title}
        </Text>
        <div className="flex flex-wrap gap-2 mt-2">
          <span className="px-2 py-0.5 rounded bg-zinc-200 dark:bg-zinc-700 text-zinc-900 dark:text-zinc-300 text-xs">
            {task.status}
          </span>
          <span className="px-2 py-0.5 rounded bg-blue-200 dark:bg-blue-900 text-blue-900 dark:text-blue-300 text-xs">
            {task.type}
          </span>
          <span className="px-2 py-0.5 rounded bg-green-200 dark:bg-emerald-900 text-green-900 dark:text-emerald-300 text-xs">
            {task.priority}
          </span>
        </div>
      </div>

      {task.description && (
        <Text
          as="p"
          variant="paragraph-small"
          className="text-gray-600 dark:text-zinc-400 leading-relaxed mb-4"
        >
          {task.description}
        </Text>
      )}

      <Divider className="my-3" />

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm text-gray-700 dark:text-zinc-300">
        <div className="flex items-center gap-2">
          <img
            src={task.assignee?.image}
            className="size-5 rounded-full"
            alt="avatar"
          />
          {task.assignee?.name || 'Unassigned'}
        </div>
        <div className="flex items-center gap-2">
          <CalendarIcon className="size-4 text-gray-500 dark:text-zinc-500" />
          {task.due_date && (
            <>Due: {format(task.due_date as string, 'dd/MM/yyyy')}</>
          )}
        </div>
      </div>
    </div>
  )
}
