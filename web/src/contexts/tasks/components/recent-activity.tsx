import { Clock } from 'lucide-react'
import Card from '../../../components/ui/card'
import { Text } from '../../../components/ui/text'
import { useTasksMock } from '../../../mock/mock-tasks'
import { RecentActivityItem } from './recent-activity-item'
import Skeleton from '../../../components/ui/skeleton'

export function RecentActivity() {
  const { tasks, isLoadingTasks } = useTasksMock()

  return (
    <Card className="bg-white dark:bg-zinc-950 dark:bg-linear-to-br dark:from-zinc-800/70 dark:to-zinc-900/50 rounded-lg transition-all duration-400 overflow-hidden">
      <div className="border-b border-zinc-200 dark:border-zinc-800 p-4">
        <Text
          as="h2"
          variant="paragraph-medium"
          className="text-lg text-zinc-800 dark:text-zinc-200"
        >
          Recent Activity
        </Text>
      </div>

      <div className="p-0">
        {!isLoadingTasks && tasks && tasks.length === 0 && (
          <div className="p-12 text-center">
            <div className="w-16 h-16 mx-auto mb-4 bg-zinc-200 dark:bg-zinc-800 rounded-full flex items-center justify-center">
              <Clock className="w-8 h-8 text-zinc-600 dark:text-zinc-500" />
            </div>
            <Text className="text-zinc-600 dark:text-zinc-400">
              No recent activity
            </Text>
          </div>
        )}

        <div className="divide-y divide-zinc-200 dark:divide-zinc-800">
          {!isLoadingTasks &&
            tasks &&
            tasks
              .slice(0, 5)
              .map((task) => <RecentActivityItem key={task.id} task={task} />)}

          {isLoadingTasks &&
            Array.from({ length: 5 }).map((_, index) => (
              <div className="p-6">
                <Skeleton
                  key={`loading-tasks-${index}`}
                  className="w-full h-12"
                />
              </div>
            ))}
        </div>
      </div>
    </Card>
  )
}
