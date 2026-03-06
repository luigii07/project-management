import {
  ArrowLeftIcon,
  CalendarIcon,
  FileStackIcon,
  PlusIcon,
  SettingsIcon,
  ZapIcon,
} from 'lucide-react'
import { useNavigate, useSearchParams } from 'react-router'
import { Text } from '../components/ui/text'
import { Button } from '../components/ui/button'
import Card from '../components/ui/card'
import {
  TabsContent,
  TabsList,
  TabsRoot,
  TabsTrigger,
} from '../components/ui/tabs'
import { ProjectTasks } from '../contexts/tasks/components/tasks-table'
import { ProjectCalendar } from '../contexts/projects/components/project-calendar'
import { CreateTaskDialog } from '../contexts/tasks/components/create-task-dialog'
import { ProjectSettings } from '../contexts/projects/components/project-settings'
import { useProjectMock } from '../mock/mock-projects'
import { useProjectTasksMock } from '../mock/mock-tasks'
import { BadgeProjectStatus } from '../contexts/projects/components/badge-project-status'
import Skeleton from '../components/ui/skeleton'

export function ProjectDetails() {
  const [searchParams, setSearchParams] = useSearchParams()
  const tab = searchParams.get('tab') || 'tasks'
  const id = searchParams.get('id')

  const navigate = useNavigate()

  const { project, isLoadingProject } = useProjectMock(
    searchParams.get('id') as string
  )

  const { tasks, isLoadingTasks } = useProjectTasksMock(
    searchParams.get('id') as string
  )

  function handleTabChange(value: string) {
    setSearchParams({ id: id as string, tab: value })
  }

  const tabs = [
    { key: 'tasks', label: 'Tasks', icon: FileStackIcon },
    { key: 'calendar', label: 'Calendar', icon: CalendarIcon },
    { key: 'settings', label: 'Settings', icon: SettingsIcon },
  ]

  const infoCards = [
    {
      label: 'Total Tasks',
      value: tasks?.length,
      color: 'text-zinc-900 dark:text-white',
    },
    {
      label: 'Completed',
      value: tasks?.filter((t) => t.status === 'DONE').length,
      color: 'text-emerald-700 dark:text-emerald-400',
    },
    {
      label: 'In Progress',
      value: tasks?.filter(
        (t) => t.status === 'IN_PROGRESS' || t.status === 'TODO'
      ).length,
      color: 'text-amber-700 dark:text-amber-400',
    },
    {
      label: 'Team Members',
      value: project?.members?.length || 0,
      color: 'text-blue-700 dark:text-blue-400',
    },
  ]

  if (!project) {
    return (
      <div className="p-6 text-center text-zinc-900 dark:text-zinc-200">
        <Text
          as="p"
          variant="heading-extra-large"
          className="md:text-5xl mt-40 mb-10"
        >
          Project not found
        </Text>
        <Button onClick={() => navigate('/projects')} className="mt-4 mx-auto">
          Back to Projects
        </Button>
      </div>
    )
  }

  return (
    <div className="space-y-5 max-w-6xl mx-auto text-zinc-900 dark:text-white">
      {/* Header */}
      <div className="flex max-md:flex-col gap-4 flex-wrap items-start justify-between max-w-6xl">
        <div className="flex items-center gap-4">
          <button
            className="p-1 rounded hover:bg-zinc-200 dark:hover:bg-zinc-700 text-zinc-600 dark:text-zinc-400"
            onClick={() => navigate('/projects')}
          >
            <ArrowLeftIcon className="w-4 h-4" />
          </button>

          <div className="flex items-center gap-3">
            <Text as="h1" variant="heading-medium">
              {project?.name}
            </Text>
            <BadgeProjectStatus variant={project.status}>
              {project?.status.replace('_', ' ')}
            </BadgeProjectStatus>
          </div>
        </div>

        <CreateTaskDialog trigger={<Button icon={PlusIcon}>New Task</Button>} />
      </div>

      {/* Info Cards */}
      <div className="grid grid-cols-2 sm:flex flex-wrap gap-6">
        {!isLoadingProject &&
          !isLoadingTasks &&
          infoCards.map((card, idx) => (
            <Card
              key={idx}
              className="dark:bg-linear-to-br dark:from-zinc-800/70 dark:to-zinc-900/50 flex justify-between sm:min-w-60 p-4 py-2.5 rounded"
            >
              <div>
                <Text
                  variant="label-small"
                  className="text-zinc-600 dark:text-zinc-400"
                >
                  {card.label}
                </Text>
                <Text
                  as="div"
                  variant="heading-large"
                  className={`${card.color}`}
                >
                  {card.value}
                </Text>
              </div>
              <ZapIcon className={`size-4 ${card.color}`} />
            </Card>
          ))}

        {(isLoadingProject || isLoadingTasks) &&
          Array.from({ length: 4 }).map((_, index) => (
            <Skeleton key={`loading-tasks-${index}`} className="w-60 h-19" />
          ))}
      </div>

      {/* Tabs */}
      <TabsRoot value={tab} onValueChange={handleTabChange} className="w-full">
        <TabsList className="inline-flex flex-wrap max-sm:grid grid-cols-3 border border-zinc-200 dark:border-zinc-800 rounded overflow-hidden transition-all duration-400">
          {tabs.map((tabItem) => (
            <TabsTrigger key={tabItem.key} value={tabItem.key} asChild>
              <button className="flex items-center gap-2 px-4 py-2 text-sm transition-all duration-400 flex-1 data-[state=active]:bg-zinc-100 dark:data-[state=active]:bg-zinc-800/80 hover:bg-zinc-50 dark:hover:bg-zinc-700">
                <tabItem.icon className="size-3.5" />
                {tabItem.label}
              </button>
            </TabsTrigger>
          ))}
        </TabsList>

        <div className="mt-6">
          <TabsContent value="tasks">
            <div className="dark:bg-zinc-900/40 rounded max-w-6xl">
              <ProjectTasks />
            </div>
          </TabsContent>

          <TabsContent value="calendar">
            <div className="dark:bg-zinc-900/40 rounded max-w-6xl">
              <ProjectCalendar tasks={tasks} />
            </div>
          </TabsContent>

          <TabsContent value="settings">
            <div className="dark:bg-zinc-900/40 rounded max-w-6xl">
              <ProjectSettings />
            </div>
          </TabsContent>
        </div>
      </TabsRoot>
    </div>
  )
}
