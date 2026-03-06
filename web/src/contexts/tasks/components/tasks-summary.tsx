import { AlertTriangle, ArrowRight, Clock, User } from 'lucide-react'
import Card from '../../../components/ui/card'
import { Text } from '../../../components/ui/text'
import { useMyStasksMock } from '../../../mock/mock-tasks'
import Skeleton from '../../../components/ui/skeleton'

export function TasksSummary() {
  const { myTasks: tasks, isLoadingMyTasks } = useMyStasksMock('user_1')

  const myTasks = tasks.filter((task) => task.assigneeId === 'user_1')

  const overdueTasks = myTasks.filter(
    (task) =>
      task.due_date &&
      new Date(task.due_date) < new Date() &&
      task.status !== 'DONE'
  )

  const inProgressIssues = myTasks.filter(
    (task) => task.status === 'IN_PROGRESS'
  )

  const summaryCards = [
    {
      title: 'My Tasks',
      count: myTasks?.length,
      icon: User,
      color:
        'bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-400',
      items: myTasks?.slice(0, 3),
    },
    {
      title: 'Overdue',
      count: overdueTasks.length,
      icon: AlertTriangle,
      color: 'bg-red-100 text-red-800 dark:bg-red-950 dark:text-red-400',
      items: overdueTasks.slice(0, 3),
    },
    {
      title: 'In Progress',
      count: inProgressIssues.length,
      icon: Clock,
      color: 'bg-blue-100 text-blue-800 dark:bg-blue-950 dark:text-blue-400',
      items: inProgressIssues.slice(0, 3),
    },
  ]

  return (
    <div className="space-y-6">
      {summaryCards.map((card) => (
        <Card
          key={card.title}
          className="bg-white dark:bg-zinc-950 dark:bg-linear-to-br dark:from-zinc-800/70 dark:to-zinc-900/50 transition-all duration-400 rounded-lg overflow-hidden"
        >
          <div className="border-b border-zinc-200 dark:border-zinc-800 p-4 pb-3">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-zinc-50 dark:bg-zinc-800 rounded-lg">
                <card.icon className="w-4 h-4 text-gray-500 dark:text-zinc-400" />
              </div>
              <div className="flex items-center justify-between flex-1">
                <Text
                  as="h3"
                  variant="label-small"
                  className="text-gray-800 dark:text-white"
                >
                  {card.title}
                </Text>

                {!isLoadingMyTasks ? (
                  <Text
                    variant="paragraph-extra-small"
                    className={`inline-block mt-1 px-2 py-1 rounded font-semibold ${card.color}`}
                  >
                    {card.count}
                  </Text>
                ) : (
                  <Skeleton className="size-6" />
                )}
              </div>
            </div>
          </div>
          <div className="p-4">
            {!isLoadingMyTasks && card.items.length === 0 && (
              <Text
                as="p"
                variant="paragraph-small"
                className="text-gray-500 dark:text-zinc-400 text-center py-4"
              >
                No {card.title.toLowerCase()}
              </Text>
            )}

            <div className="space-y-3">
              {!isLoadingMyTasks && (
                <>
                  {card.items.map((issue) => (
                    <div
                      key={issue.id}
                      className="p-3 rounded-lg bg-zinc-50 dark:bg-zinc-900 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors cursor-pointer"
                    >
                      <Text
                        as="h4"
                        variant="label-small"
                        className="text-gray-800 dark:text-white truncate"
                      >
                        {issue.title}
                      </Text>
                      <Text
                        as="p"
                        variant="paragraph-extra-small"
                        className="text-gray-600 dark:text-zinc-400 capitalize mt-1"
                      >
                        {issue.type} • {issue.priority} priority
                      </Text>
                    </div>
                  ))}
                  {card.count > 3 && (
                    <button className="flex items-center justify-center w-full text-sm text-gray-500 dark:text-zinc-400 hover:text-gray-800 dark:hover:text-white mt-2">
                      View {card.count - 3} more{' '}
                      <ArrowRight className="w-3 h-3 ml-2" />
                    </button>
                  )}
                </>
              )}

              {isLoadingMyTasks &&
                Array.from({ length: 3 }).map((_, index) => (
                  <Skeleton
                    key={`loading-tasks-${index}`}
                    className="w-full h-16"
                    rounded="lg"
                  />
                ))}
            </div>
          </div>
        </Card>
      ))}
    </div>
  )
}
