import { Link } from 'react-router'
import type { Project } from '../models/project'
import { cardVariants } from '../../../components/ui/card'
import { twMerge } from 'tailwind-merge'
import { Text } from '../../../components/ui/text'

interface ProjectCardProps {
  project: Project
}

export function ProjectCard({ project }: ProjectCardProps) {
  const statusColors = {
    PLANNING: 'bg-gray-200 dark:bg-zinc-600 text-gray-900 dark:text-zinc-200',
    ACTIVE:
      'bg-emerald-200 dark:bg-emerald-500 text-emerald-900 dark:text-emerald-900',
    ON_HOLD:
      'bg-amber-200 dark:bg-amber-500 text-amber-900 dark:text-amber-900',
    COMPLETED: 'bg-blue-200 dark:bg-blue-500 text-blue-900 dark:text-blue-900',
    CANCELLED: 'bg-red-200 dark:bg-red-500 text-red-900 dark:text-red-900',
  }

  return (
    <Link
      to={`/project-details?id=${project.id}&tab=tasks`}
      className={twMerge(
        cardVariants(),
        'bg-white dark:bg-zinc-950 dark:bg-linear-to-br dark:from-zinc-800/70 dark:to-zinc-900/50 rounded-lg p-5 transition-all duration-400 group'
      )}
    >
      {/* Header */}
      <div className="flex items-start justify-between mb-3">
        <div className="flex-1 min-w-0">
          <Text
            as="h3"
            variant="heading-small"
            className="text-gray-900 dark:text-zinc-200 mb-1 truncate group-hover:text-blue-500 dark:group-hover:text-blue-400 transition-colors"
          >
            {project.name}
          </Text>
          <Text
            as="p"
            variant="paragraph-small"
            className="text-gray-500 dark:text-zinc-400 line-clamp-2 mb-3"
          >
            {project.description || 'No description'}
          </Text>
        </div>
      </div>

      <div className="flex items-center justify-between mb-4">
        <Text
          variant="label-extra-small"
          className={`px-2 py-0.5 rounded ${statusColors[project.status]}`}
        >
          {project.status.replace('_', ' ')}
        </Text>
        <Text
          variant="label-extra-small"
          className="text-gray-500 dark:text-zinc-500 capitalize"
        >
          {project.priority} priority
        </Text>
      </div>

      {/* Progress */}
      <div className="space-y-2">
        <Text
          as="div"
          variant="paragraph-extra-small"
          className="flex items-center justify-between"
        >
          <span className="text-gray-500 dark:text-zinc-500">Progress</span>
          <span className="text-gray-400 dark:text-zinc-400">
            {project.progress || 0}%
          </span>
        </Text>
        <div className="w-full bg-gray-200 dark:bg-zinc-800 h-1.5 rounded">
          <div
            className="h-1.5 rounded bg-blue-500"
            style={{ width: `${project.progress || 0}%` }}
          />
        </div>
      </div>
    </Link>
  )
}
