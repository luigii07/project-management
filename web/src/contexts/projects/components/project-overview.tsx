import { ArrowRight, FolderOpen } from 'lucide-react'
import { Link } from 'react-router'
import { CreateProjectDialog } from './create-project-dialog'
import { useCurrentWorkspace } from '../../../stores/workspace-store'
import Card from '../../../components/ui/card'
import { Text } from '../../../components/ui/text'
import { Button } from '../../../components/ui/button'
import { useProjectsMock } from '../../../mock/mock-projects'
import { ProjectOverviewItem } from './project-overview-item'
import Skeleton from '../../../components/ui/skeleton'

export function ProjectOverview() {
  const { currentWorkspaceId } = useCurrentWorkspace()

  const { projects, isLoadingProjects } = useProjectsMock(
    currentWorkspaceId as string
  )

  if (!projects) return

  return (
    <Card className="bg-white dark:bg-zinc-950 dark:bg-linear-to-br dark:from-zinc-800/70 dark:to-zinc-900/50 transition-all duration-400 rounded-lg overflow-hidden">
      <div className="border-b border-zinc-200 dark:border-zinc-800 p-4 flex items-center justify-between transition-colors duration-400">
        <Text
          as="h2"
          variant="paragraph-medium"
          className="text-zinc-800 dark:text-zinc-300"
        >
          Project Overview
        </Text>
        <Link
          to={'/projects'}
          className="text-sm text-zinc-600 hover:text-zinc-700 dark:text-zinc-400 dark:hover:text-zinc-300 flex items-center"
        >
          View all <ArrowRight className="w-4 h-4 ml-2" />
        </Link>
      </div>

      <div className="p-0">
        {projects && projects.length === 0 && (
          <div className="p-12 text-center">
            <div className="w-16 h-16 mx-auto mb-4 bg-zinc-200 text-zinc-600 dark:bg-zinc-800 dark:text-zinc-500 rounded-full flex items-center justify-center">
              <FolderOpen size={32} />
            </div>
            <Text
              as="p"
              variant="paragraph-medium"
              className="text-zinc-600 dark:text-zinc-400"
            >
              No projects yet
            </Text>

            <CreateProjectDialog
              trigger={
                <Button className="mt-4 mx-auto">
                  Create your First Project
                </Button>
              }
            />
          </div>
        )}

        <div className="divide-y divide-zinc-200 dark:divide-zinc-800 transition-colors duration-400">
          {!isLoadingProjects &&
            projects
              .slice(0, 2)
              .map((project) => (
                <ProjectOverviewItem key={project.id} project={project} />
              ))}

          {isLoadingProjects &&
            Array.from({ length: 2 }).map(() => (
              <div className="p-6">
                <Skeleton className="w-full h-28" />
              </div>
            ))}
        </div>
      </div>
    </Card>
  )
}
