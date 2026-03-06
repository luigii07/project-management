import { Bug, GitCommit, MessageSquare, Square, Zap } from 'lucide-react'
import type { Task } from '../models/task'
import { Text } from '../../../components/ui/text'
import { BadgeTaskStatus } from './badge-task-status'
import { format } from 'date-fns'

interface RecentActivityItemProps {
  task: Task
}

export function RecentActivityItem({ task }: RecentActivityItemProps) {
  const typeIcons = {
    BUG: { icon: Bug, color: 'text-red-500 dark:text-red-400' },
    FEATURE: { icon: Zap, color: 'text-blue-500 dark:text-blue-400' },
    TASK: { icon: Square, color: 'text-green-500 dark:text-green-400' },
    IMPROVEMENT: {
      icon: MessageSquare,
      color: 'text-amber-500 dark:text-amber-400',
    },
    OTHER: { icon: GitCommit, color: 'text-purple-500 dark:text-purple-400' },
  }

  const TypeIcon = typeIcons[task.type]?.icon || Square
  const iconColor =
    typeIcons[task.type]?.color || 'text-gray-500 dark:text-gray-400'

  return (
    <div
      key={task.id}
      className="p-6 hover:bg-zinc-50 dark:hover:bg-zinc-900/50 transition-colors"
    >
      <div className="flex items-start gap-4">
        <div className="p-2 bg-zinc-200 dark:bg-zinc-800 rounded-lg">
          <TypeIcon className={`w-4 h-4 ${iconColor}`} />
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between mb-2">
            <Text className="text-zinc-800 dark:text-zinc-200 truncate">
              {task.title}
            </Text>

            <BadgeTaskStatus variant={task.status}>
              {task.status.replace('_', ' ')}
            </BadgeTaskStatus>
          </div>
          <Text
            as="div"
            variant="paragraph-extra-small"
            className="flex items-center gap-3 text-zinc-500 dark:text-zinc-400"
          >
            <span className="capitalize">{task.type.toLowerCase()}</span>
            {task.assignee && (
              <div className="flex items-center gap-1">
                <div className="w-4 h-4 bg-zinc-300 dark:bg-zinc-700 rounded-full flex items-center justify-center text-[10px] text-zinc-800 dark:text-zinc-200">
                  {task.assignee.name[0].toUpperCase()}
                </div>
                {task.assignee.name}
              </div>
            )}
            <span>{format(task.updatedAt, 'MMM d, h:mm a')}</span>
          </Text>
        </div>
      </div>
    </div>
  )
}
