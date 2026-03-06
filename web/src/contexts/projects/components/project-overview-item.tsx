import { Link } from 'react-router'
import type { Project } from '../models/project'
import { Text } from '../../../components/ui/text'
import { BadgeProjectStatus } from './badge-project-status'
import { Calendar, UsersIcon } from 'lucide-react'
import { format } from 'date-fns'
import { BadgeProjectPriority } from './badge-project-priority'

interface ProjectOverviewItemProps {
  project: Project
}

export function ProjectOverviewItem({ project }: ProjectOverviewItemProps) {
  return (
    <Link
      key={project.id}
      to={`/project-details?id=${project.id}&tab=tasks`}
      className="block p-6 hover:bg-zinc-50 dark:hover:bg-zinc-900/50 transition-colors"
    >
      <div className="flex items-start justify-between mb-3">
        <div className="flex-1">
          <Text
            as="h3"
            variant="heading-small"
            className="text-zinc-800 dark:text-zinc-300 mb-1"
          >
            {project.name}
          </Text>
          <Text
            as="p"
            variant="paragraph-small"
            className="text-zinc-600 dark:text-zinc-400 line-clamp-2"
          >
            {project.description || 'No description'}
          </Text>
        </div>
        <div className="flex items-center gap-2 ml-4">
          <BadgeProjectStatus variant={project.status}>
            {project.status
              .replace('_', ' ')
              .replaceAll(/\b\w/g, (c) => c.toUpperCase())}
          </BadgeProjectStatus>

          <BadgeProjectPriority
            variant={project.priority}
            className="w-2 h-2 rounded-full border-2"
          />
        </div>
      </div>

      <div className="flex items-center justify-between text-xs text-zinc-500 dark:text-zinc-500 mb-3">
        <div className="flex items-center gap-4">
          {project.members?.length > 0 && (
            <div className="flex items-center gap-1">
              <UsersIcon className="w-3 h-3" />
              {project.members.length} members
            </div>
          )}
          {project.end_date && (
            <div className="flex items-center gap-1">
              <Calendar className="w-3 h-3" />
              {format(project.end_date, 'MMM d, yyyy')}
            </div>
          )}
        </div>
      </div>

      <div className="space-y-2">
        <div className="flex items-center justify-between text-xs">
          <Text
            variant="paragraph-extra-small"
            className="text-zinc-500 dark:text-zinc-500"
          >
            Progress
          </Text>
          <span className="text-zinc-600 dark:text-zinc-400">
            {project.progress || 0}%
          </span>
        </div>
        <div className="w-full bg-zinc-200 dark:bg-zinc-800 rounded h-1.5">
          <div
            className="h-1.5 bg-blue-500 rounded"
            style={{ width: `${project.progress || 0}%` }}
          />
        </div>
      </div>
    </Link>
  )
}
