import { PenIcon } from 'lucide-react'
import { format } from 'date-fns'

import { Text } from '../../../components/ui/text'
import Skeleton from '../../../components/ui/skeleton'

import type { Project } from '../models/project'

interface ProjectInfoProps {
  project: Project
  isLoadingProject: boolean
}

export function ProjectInfo({ project, isLoadingProject }: ProjectInfoProps) {
  if (isLoadingProject) {
    return (
      <div className="p-4 rounded-md border border-gray-300 dark:border-zinc-800">
        <Skeleton className="w-32 h-6 mb-3" />
        <div className="flex items-center gap-2 mb-3">
          <Skeleton className="w-48 h-5" />
        </div>
        <Skeleton className="w-40 h-4 mb-3" />
        <div className="flex flex-wrap gap-4">
          <Skeleton className="w-24 h-5" />
          <Skeleton className="w-24 h-5" />
          <Skeleton className="w-24 h-5" />
        </div>
      </div>
    )
  }

  if (!project) {
    return null
  }

  return (
    <div className="p-4 rounded-md bg-white dark:bg-zinc-900 text-zinc-700 dark:text-zinc-200 border border-gray-300 dark:border-zinc-800">
      <Text className="text-xl font-medium mb-4">Project Details</Text>
      <Text as="h2" className="flex items-center gap-2">
        <PenIcon className="size-4" /> {project.name}
      </Text>
      {project.start_date && (
        <Text as="p" variant="paragraph-extra-small" className="mt-3">
          Project Start Date:{' '}
          {format(project.start_date as string, 'dd/MM/yyyy')}
        </Text>
      )}
      <Text
        as="div"
        className="flex flex-wrap gap-4 text-sm text-gray-500 dark:text-zinc-400 mt-3"
      >
        <span>Status: {project.status}</span>
        <span>Priority: {project.priority}</span>
        <span>Progress: {project.progress}%</span>
      </Text>
    </div>
  )
}
