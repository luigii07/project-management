import { Plus } from 'lucide-react'
import { dummyUsers } from '../mock'
import { Button } from '../components/ui/button'
import { CreateProjectDialog } from '../contexts/projects/components/create-project-dialog'
import { StatsGrid } from '../contexts/workspaces/components/stats-grid'
import { Text } from '../components/ui/text'
import { ProjectOverview } from '../contexts/projects/components/project-overview'
import { TasksSummary } from '../contexts/tasks/components/tasks-summary'
import { RecentActivity } from '../contexts/tasks/components/recent-activity'

export function Dashboard() {
  const user = dummyUsers[0]

  return (
    <div className="max-w-6xl mx-auto">
      <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-6 ">
        <div>
          <Text
            as="h3"
            variant="heading-medium"
            className="sm:text-2xl font-semibold mb-1 transition duration-300"
          >
            {' '}
            Welcome back, {user?.name || 'User'}{' '}
          </Text>
          <Text
            as="p"
            variant="paragraph-small"
            className="text-gray-500 dark:text-zinc-400 transition duration-300"
          >
            {' '}
            Here's what's happening with your projects today{' '}
          </Text>
        </div>

        <CreateProjectDialog
          trigger={<Button icon={Plus}>New Project</Button>}
        />
      </div>

      <StatsGrid />

      <div className="grid lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-8">
          <ProjectOverview />
          <RecentActivity />
        </div>
        <div>
          <TasksSummary />
        </div>
      </div>
    </div>
  )
}
