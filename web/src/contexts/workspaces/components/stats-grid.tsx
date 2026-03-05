import { AlertTriangle, CheckCircle, FolderOpen, Users } from 'lucide-react'
import React from 'react'
import { useCurrentWorkspace } from '../../../stores/workspace-store'
import { Text } from '../../../components/ui/text'
import Card from '../../../components/ui/card'

export function StatsGrid() {
  const { currentWorkspace } = useCurrentWorkspace()

  const [stats, setStats] = React.useState({
    totalProjects: 0,
    activeProjects: 0,
    completedProjects: 0,
    myTasks: 0,
    overdueIssues: 0,
  })

  const statCards = [
    {
      icon: FolderOpen,
      title: 'Total Projects',
      value: stats.totalProjects,
      subtitle: `projects in ${currentWorkspace?.name}`,
      bgColor: 'bg-blue-500/10',
      textColor: 'text-blue-500',
    },
    {
      icon: CheckCircle,
      title: 'Completed Projects',
      value: stats.completedProjects,
      subtitle: `of ${stats.totalProjects} total`,
      bgColor: 'bg-emerald-500/10',
      textColor: 'text-emerald-500',
    },
    {
      icon: Users,
      title: 'My Tasks',
      value: stats.myTasks,
      subtitle: 'assigned to me',
      bgColor: 'bg-purple-500/10',
      textColor: 'text-purple-500',
    },
    {
      icon: AlertTriangle,
      title: 'Overdue',
      value: stats.overdueIssues,
      subtitle: 'need attention',
      bgColor: 'bg-amber-500/10',
      textColor: 'text-amber-500',
    },
  ]

  React.useEffect(() => {
    if (currentWorkspace) {
      setStats({
        totalProjects: currentWorkspace.projects.length,
        activeProjects: currentWorkspace.projects.filter(
          (project) =>
            project.status !== 'CANCELLED' && project.status !== 'COMPLETED'
        ).length,
        completedProjects: currentWorkspace.projects
          .filter((project) => project.status === 'COMPLETED')
          .reduce((acc, project) => acc + project.tasks.length, 0),
        myTasks: currentWorkspace.projects.reduce(
          (acc, project) =>
            acc +
            project.tasks.filter(
              (t) => t.assignee?.email === currentWorkspace.owner.email
            ).length,
          0
        ),
        overdueIssues: currentWorkspace.projects.reduce(
          (acc, project) =>
            acc +
            project.tasks.filter((t) => new Date(t.due_date) < new Date())
              .length,
          0
        ),
      })
    }
  }, [currentWorkspace])

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 my-9">
      {statCards.map(
        ({ icon: Icon, title, value, subtitle, bgColor, textColor }, i) => (
          <Card
            key={i}
            className="bg-white dark:bg-zinc-950 dark:bg-linear-to-br dark:from-zinc-800/70 dark:to-zinc-900/50 transition-colors duration-400 rounded-md"
          >
            <div className="p-6 py-4">
              <div className="flex items-start justify-between">
                <div>
                  <Text
                    as="p"
                    variant="paragraph-small"
                    className="text-zinc-500 dark:text-zinc-400 mb-1"
                  >
                    {title}
                  </Text>
                  <Text
                    as="p"
                    variant="heading-extra-large"
                    className="text-zinc-800 dark:text-white transition-colors duration-400"
                  >
                    {value}
                  </Text>
                  {subtitle && (
                    <Text
                      as="p"
                      variant="paragraph-extra-small"
                      className="text-zinc-400 dark:text-zinc-500 mt-1"
                    >
                      {subtitle}
                    </Text>
                  )}
                </div>
                <div className={`p-3 rounded-xl ${bgColor} bg-opacity-20`}>
                  <Icon size={20} className={textColor} />
                </div>
              </div>
            </div>
          </Card>
        )
      )}
    </div>
  )
}
