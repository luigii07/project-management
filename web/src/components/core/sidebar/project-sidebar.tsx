import { ArrowRightIcon } from 'lucide-react'
import { Link } from 'react-router'
import { useCurrentWorkspace } from '../../../stores/workspace-store'
import { Text } from '../../ui/text'
import { useProjectsMock } from '../../../mock/mock-projects'
import Skeleton from '../../ui/skeleton'
import { ProjectSidebarItem } from './project-sidebar-item'

export function ProjectSidebar() {
  const { currentWorkspaceId } = useCurrentWorkspace()
  const { projects, isLoadingProjects } = useProjectsMock(
    currentWorkspaceId as string
  )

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
        {!isLoadingProjects &&
          projects &&
          projects.length > 0 &&
          projects.map((project) => (
            <ProjectSidebarItem key={project.id} project={project} />
          ))}

        {isLoadingProjects &&
          Array.from({ length: 3 }).map((_, index) => (
            <Skeleton
              key={`loading-projects-${index}`}
              rounded="lg"
              className="w-full h-9"
            />
          ))}
      </div>
    </div>
  )
}
