import { Check, ChevronDown, Plus } from 'lucide-react'
import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuItemIndicator,
  DropdownMenuLabel,
  DropdownMenuTrigger,
} from '../../ui/dropdown-menu'
import { Text } from '../../ui/text'
import Divider from '../../ui/divider'
import { dummyWorkspaces } from '../../../mock'
import { useCurrentWorkspace } from '../../../stores/workspace-store'
import { useWorkspacesMock } from '../../../mock/mock-workspaces'
import Skeleton from '../../ui/skeleton'

export function WorkspaceDropdown() {
  const { currentWorkspaceId, currentWorkspace, setCurrentWorkspace } =
    useCurrentWorkspace()

  const { workspaces, isLoadingWorkspaces } = useWorkspacesMock()

  if (isLoadingWorkspaces) {
    return (
      <div className="relative p-4">
        <Skeleton className="w-full h-15" />
      </div>
    )
  }

  return (
    <div className="relative p-4">
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <button className="w-full flex items-center justify-between p-3 h-auto text-left rounded hover:bg-gray-100 dark:hover:bg-zinc-800 cursor-pointer outline-none">
            <div className="flex items-center gap-3">
              <img
                src={'/favicon.ico'}
                alt={''}
                className="w-8 h-8 rounded shadow"
              />
              <div className="min-w-0 flex-1">
                <Text
                  as="p"
                  variant="heading-extra-small"
                  className="text-gray-800 dark:text-white truncate"
                >
                  {currentWorkspace?.name}
                </Text>
                <Text
                  as="p"
                  variant="paragraph-extra-small"
                  className="text-gray-500 dark:text-zinc-400 truncate"
                >
                  {dummyWorkspaces.length} workspace
                  {dummyWorkspaces.length !== 1 ? 's' : ''}
                </Text>
              </div>
            </div>
            <ChevronDown className="w-4 h-4 text-gray-500 dark:text-zinc-400 shrink-0" />
          </button>
        </DropdownMenuTrigger>

        <DropdownMenuContent>
          <div className="p-2">
            <DropdownMenuLabel className="mb-1 px-2">
              <Text
                variant="label-extra-small"
                className="text-gray-500 dark:text-zinc-400 uppercase tracking-wider"
              >
                Workspaces
              </Text>
            </DropdownMenuLabel>

            {workspaces.map((workspace) => (
              <DropdownMenuCheckboxItem
                key={workspace.id}
                checked={workspace.id === currentWorkspaceId}
                onClick={() => setCurrentWorkspace(workspace.id)}
                className="flex items-center gap-3 p-2 cursor-pointer rounded hover:bg-gray-100 dark:hover:bg-zinc-800 outline-none"
              >
                <img
                  src={workspace.image_url}
                  alt={''}
                  className="w-6 h-6 rounded"
                />
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-gray-800 dark:text-white truncate">
                    {workspace.name}
                  </p>
                  <p className="text-xs text-gray-500 dark:text-zinc-400 truncate">
                    {workspace?.members.length} member
                    {workspace?.members.length === 0 ? '' : 's'}
                  </p>
                </div>
                <DropdownMenuItemIndicator>
                  <Check className="w-4 h-4 text-blue-600 dark:text-blue-400 shrink-0" />
                </DropdownMenuItemIndicator>
              </DropdownMenuCheckboxItem>
            ))}
          </div>

          <Divider orientation="horizontal" />

          <div className="p-2 cursor-pointer group hover:bg-gray-100 dark:hover:bg-zinc-800">
            <Text
              as="p"
              variant="paragraph-extra-small"
              className="w-full inline-flex items-center gap-2 my-1 text-blue-600 dark:text-blue-400 group-hover:text-blue-500 dark:group-hover:text-blue-300"
            >
              <Plus className="size-4" />
              Create Workspace
            </Text>
          </div>
        </DropdownMenuContent>
      </DropdownMenu>
    </div>
  )
}
