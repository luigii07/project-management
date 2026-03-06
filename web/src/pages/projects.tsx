import { FolderOpen, Plus, Search } from 'lucide-react'
import { Button } from '../components/ui/button'
import { Text } from '../components/ui/text'
import { CreateProjectDialog } from '../contexts/projects/components/create-project-dialog'
import { Input } from '../components/ui/input'
import {
  SelectContent,
  SelectItem,
  SelectRoot,
  SelectTrigger,
  SelectValue,
} from '../components/ui/select'
import { ProjectCard } from '../contexts/projects/components/project-card'
import { useProjectsMock } from '../mock/mock-projects'
import Skeleton from '../components/ui/skeleton'

export function Projects() {
  const { projects, isLoadingProjects } = useProjectsMock()

  return (
    <div className="space-y-6 max-w-6xl mx-auto">
      {/* Header */}
      <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-6">
        <div>
          <Text
            as="h1"
            variant="heading-medium"
            className="sm:text-2xl font-semibold text-gray-900 dark:text-white mb-1"
          >
            {' '}
            Projects{' '}
          </Text>
          <Text
            as="p"
            variant="paragraph-small"
            className="text-gray-500 dark:text-zinc-400"
          >
            {' '}
            Manage and track your projects{' '}
          </Text>
        </div>

        <CreateProjectDialog
          trigger={<Button icon={Plus}>New Project</Button>}
        />
      </div>

      {/* Search and Filters */}
      <div className="flex-1 flex flex-col md:flex-row gap-4">
        <div className="relative w-full max-w-sm">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 dark:text-zinc-400 w-4 h-4" />

          <Input icon={Search} placeholder="Search projects..." />
        </div>
        <SelectRoot defaultValue="ALL">
          <SelectTrigger className="min-w-32">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="ALL">All Status</SelectItem>
            <SelectItem value="ACTIVE">Active</SelectItem>
            <SelectItem value="PLANNING">Planning</SelectItem>
            <SelectItem value="COMPLETED">Completed</SelectItem>
            <SelectItem value="ON_HOLD">On Hold</SelectItem>
            <SelectItem value="CANCELLED">Cancelled</SelectItem>
          </SelectContent>
        </SelectRoot>

        <SelectRoot defaultValue="ALL">
          <SelectTrigger className="min-w-32">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="ALL">All Priority</SelectItem>
            <SelectItem value="HIGH">High</SelectItem>
            <SelectItem value="MEDIUM">Medium</SelectItem>
            <SelectItem value="LOW">Low</SelectItem>
          </SelectContent>
        </SelectRoot>
      </div>

      {/* Projects Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {!isLoadingProjects && projects?.length === 0 && (
          <div className="col-span-full text-center py-16">
            <div className="w-24 h-24 mx-auto mb-6 bg-gray-200 dark:bg-zinc-800 rounded-full flex items-center justify-center">
              <FolderOpen className="w-12 h-12 text-gray-400 dark:text-zinc-500" />
            </div>
            <Text
              as="h3"
              variant="heading-medium"
              className="text-lg font-semibold text-gray-900 dark:text-white mb-1"
            >
              No projects found
            </Text>
            <Text
              variant="paragraph-small"
              className="text-gray-500 dark:text-zinc-400 mb-6"
            >
              Create your first project to get started
            </Text>

            <CreateProjectDialog
              trigger={
                <Button className="mx-auto mt-4" icon={Plus}>
                  New Project
                </Button>
              }
            />
          </div>
        )}

        {!isLoadingProjects &&
          projects.length > 0 &&
          projects?.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}

        {isLoadingProjects &&
          Array.from({ length: 3 }).map((_, index) => (
            <div
              key={`loading-projects-${index}`}
              className="flex flex-col w-full h-50 p-5 rounded-lg bg-white dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 transition duration-400"
            >
              <div className="mb-6">
                <Skeleton className="w-1/2 h-5 mb-3" rounded="sm" />
                <Skeleton className="w-full h-4 mb-1" rounded="sm" />
                <Skeleton className="w-3/5 h-4 mb-1" rounded="sm" />
              </div>

              <div className="flex justify-between items-center">
                <Skeleton className="w-20 h-6" rounded="sm" />
                <Skeleton className="w-24 h-4" rounded="sm" />
              </div>

              <div className="space-y-2 mt-auto">
                <div className="flex justify-between items-center">
                  <Skeleton className="w-14 h-2.5" rounded="xs" />
                  <Skeleton className="w-5 h-3" />
                </div>

                <Skeleton className="w-full h-1.5" rounded="full" />
              </div>
            </div>
          ))}
      </div>
    </div>
  )
}
