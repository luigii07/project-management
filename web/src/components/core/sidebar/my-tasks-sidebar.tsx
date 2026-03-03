import { CheckSquareIcon, ChevronRightIcon } from 'lucide-react'
import React from 'react'
import { Link } from 'react-router'
import { Text } from '../../ui/text'
import {
  CollapsibleContent,
  CollapsibleRoot,
  CollapsibleTrigger,
} from '../../ui/collapsible'
import { useCurrentWorkspace } from '../../../stores/workspace-store'
import type { TaskStatus } from '../../../contexts/tasks/models/task'

export function MyTasksSidebar() {
  const [showMyTasks, setShowMyTasks] = React.useState(false)
  const { currentWorkspace, currentWorkspaceId } = useCurrentWorkspace()

  React.useEffect(() => {}, [currentWorkspaceId, currentWorkspace])

  const myTasks = React.useMemo(() => {
    return currentWorkspace?.projects.flatMap((project) => {
      return project.tasks.filter((task) => task.assigneeId === 'user_1')
    })
  }, [currentWorkspace])

  const getTaskStatusColor = (status: TaskStatus) => {
    switch (status) {
      case 'DONE':
        return 'bg-green-500'
      case 'IN_PROGRESS':
        return 'bg-yellow-500'
      case 'TODO':
        return 'bg-gray-500 dark:bg-zinc-500'
      default:
        return 'bg-gray-400 dark:bg-zinc-400'
    }
  }

  return (
    <CollapsibleRoot open={showMyTasks} onOpenChange={setShowMyTasks}>
      <div className="mt-6 px-3">
        <CollapsibleTrigger>
          <div className="flex items-center justify-between px-3 py-2 rounded-lg cursor-pointer hover:bg-gray-100 dark:hover:bg-zinc-800 transition">
            <div className="flex items-center gap-2">
              <CheckSquareIcon className="w-4 h-4 text-gray-500 dark:text-zinc-400" />
              <Text
                as="h3"
                variant="label-small"
                className="text-gray-700 dark:text-zinc-300"
              >
                My Tasks
              </Text>
              <Text
                variant="paragraph-extra-small"
                className="bg-gray-200 dark:bg-zinc-700 text-gray-700 dark:text-zinc-300 px-2 py-0.5 rounded transition duration-400"
              >
                {myTasks?.length}
              </Text>
            </div>
            <ChevronRightIcon
              className={`w-4 h-4 text-gray-500 dark:text-zinc-400 transition ${showMyTasks ? 'rotate-90' : 'rotate-0'}`}
            />
          </div>
        </CollapsibleTrigger>

        <CollapsibleContent>
          <div className="mt-2 pl-2">
            <div className="space-y-1">
              {myTasks?.length === 0 ? (
                <div className="px-3 py-2 text-xs text-gray-500 dark:text-zinc-500 text-center">
                  No tasks assigned
                </div>
              ) : (
                myTasks?.map((task, index) => (
                  <Link
                    key={index}
                    to={`/task-details?projectId=${task.projectId}&taskId=${task.id}`}
                    className="w-full rounded-lg transition-all duration-200 text-gray-700 dark:text-zinc-300 hover:bg-gray-100 dark:hover:bg-zinc-800 hover:text-black dark:hover:text-white"
                  >
                    <div className="flex items-center gap-2 px-3 py-2 w-full min-w-0">
                      <div
                        className={`w-2 h-2 rounded-full ${getTaskStatusColor(task.status)} shrink-0`}
                      />
                      <div className="flex-1 min-w-0">
                        <Text
                          as="p"
                          variant="paragraph-extra-small"
                          className="font-medium truncate"
                        >
                          {task.title}
                        </Text>
                        <Text
                          as="p"
                          variant="paragraph-extra-small"
                          className="text-gray-500 dark:text-zinc-500 lowercase"
                        >
                          {task.status.replace('_', ' ')}
                        </Text>
                      </div>
                    </div>
                  </Link>
                ))
              )}
            </div>
          </div>
        </CollapsibleContent>
      </div>
    </CollapsibleRoot>
  )
}
