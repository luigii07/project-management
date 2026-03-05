import {
  ArrowRightIcon,
  CalendarIcon,
  ChevronRightIcon,
  KanbanIcon,
  SettingsIcon,
} from 'lucide-react'
import { Link, useLocation, useSearchParams } from 'react-router'
import { useCurrentWorkspace } from '../../../stores/workspace-store'
import {
  CollapsibleContent,
  CollapsibleRoot,
  CollapsibleTrigger,
} from '../../ui/collapsible'
import { Text } from '../../ui/text'
import type { ProjectStatus } from '../../../contexts/projects/models/project'

export function ProjectSidebar() {
  const { currentWorkspace } = useCurrentWorkspace()
  const location = useLocation()
  const [searchParams] = useSearchParams()

  const projects = currentWorkspace?.projects || []

  const getProjectSubItems = (projectId: string) => [
    {
      title: 'Tasks',
      icon: KanbanIcon,
      url: `/project-details?id=${projectId}&tab=tasks`,
    },
    {
      title: 'Calendar',
      icon: CalendarIcon,
      url: `/project-details?id=${projectId}&tab=calendar`,
    },
    {
      title: 'Settings',
      icon: SettingsIcon,
      url: `/project-details?id=${projectId}&tab=settings`,
    },
  ]

  const getProjectStatusColor = (status: ProjectStatus) => {
    switch (status) {
      case 'COMPLETED':
        return 'bg-blue-500'
      case 'ON_HOLD':
        return 'bg-yellow-500'
      case 'PLANNING':
        return 'bg-gray-500 dark:bg-zinc-500'
      default:
      case 'CANCELLED':
        return 'bg-red-500 dark:bg-red-500'
      case 'ACTIVE':
        return 'bg-green-500'
    }
  }

  return (
    <div className="mt-6 px-3">
      <div className="flex items-center justify-between px-3 py-2">
        <Text
          as="h3"
          variant="label-extra-small"
          className="font-medium text-gray-500 dark:text-zinc-400 uppercase tracking-wider"
        >
          Projects
        </Text>
        <Link to="/projects">
          <button className="size-5 text-gray-500 dark:text-zinc-400 hover:text-gray-900 dark:hover:text-white hover:bg-gray-100 dark:hover:bg-zinc-800 rounded flex items-center justify-center transition-colors duration-200">
            <ArrowRightIcon className="size-3" />
          </button>
        </Link>
      </div>

      <div className="space-y-1 px-3">
        {projects?.map((project) => (
          <CollapsibleRoot key={project.id}>
            <CollapsibleTrigger asChild>
              <button className="group w-full flex items-center gap-2 px-3 py-2 rounded-lg transition-colors duration-200 text-gray-700 dark:text-zinc-300 hover:bg-gray-100 dark:hover:bg-zinc-800 hover:text-gray-900 dark:hover:text-white cursor-pointer">
                <ChevronRightIcon className="size-3 text-gray-500 dark:text-zinc-400 transition-transform duration-200 group-data-[state=open]:rotate-90" />
                <div
                  className={`size-2 rounded-full ${getProjectStatusColor(project.status)}`}
                />
                <Text variant="paragraph-small" className="truncate max-w-40">
                  {project.name}
                </Text>
              </button>
            </CollapsibleTrigger>

            <CollapsibleContent className="ml-5 mt-1 space-y-1">
              {getProjectSubItems(project.id).map((subItem) => {
                const isActive =
                  location.pathname === '/project-details' &&
                  searchParams.get('id') === project.id &&
                  searchParams.get('tab') === subItem.title.toLowerCase()

                return (
                  <Link
                    key={subItem.title}
                    to={subItem.url}
                    className={`flex items-center gap-3 px-3 py-1.5 rounded-lg transition-colors duration-200 text-xs ${
                      isActive
                        ? 'bg-blue-100 text-blue-600 hover:bg-blue-200 dark:bg-blue-500/10 dark:text-blue-400 dark:hover:bg-blue-500/20'
                        : 'text-gray-600 dark:text-zinc-400 hover:text-gray-900 dark:hover:text-white hover:bg-gray-100 dark:hover:bg-zinc-800'
                    }`}
                  >
                    <subItem.icon className="size-3" />
                    {subItem.title}
                  </Link>
                )
              })}
            </CollapsibleContent>
          </CollapsibleRoot>
        ))}
      </div>
    </div>
  )
}
