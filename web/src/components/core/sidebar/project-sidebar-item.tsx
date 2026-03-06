import {
  CalendarIcon,
  ChevronRightIcon,
  KanbanIcon,
  SettingsIcon,
} from 'lucide-react'
import {
  CollapsibleContent,
  CollapsibleRoot,
  CollapsibleTrigger,
} from '../../ui/collapsible'
import type {
  Project,
  ProjectStatus,
} from '../../../contexts/projects/models/project'
import { Text } from '../../ui/text'
import { Link, useLocation, useSearchParams } from 'react-router'

interface ProjectSidebarItemProps {
  project: Project
}

export function ProjectSidebarItem({ project }: ProjectSidebarItemProps) {
  const location = useLocation()
  const [searchParams] = useSearchParams()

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

  function getProjectStatusColor(status: ProjectStatus) {
    switch (status) {
      case 'PLANNING':
        return 'bg-zinc-500 dark:bg-zinc-600'
      case 'ACTIVE':
        return 'bg-emerald-500 dark:bg-emerald-500'
      case 'ON_HOLD':
        return 'bg-amber-500 dark:bg-amber-500'
      case 'COMPLETED':
        return 'bg-blue-500 dark:bg-blue-500'
      case 'CANCELLED':
        return 'bg-red-500 dark:bg-red-500'
    }
  }

  return (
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
  )
}
