import { Check, ChevronDown, Plus } from 'lucide-react'
import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuItemIndicator,
  DropdownMenuLabel,
  DropdownMenuTrigger,
} from '../ui/dropdown-menu'
import { Text } from '../ui/text'
import Divider from '../ui/divider'

export function WorkspaceDropdown() {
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
                  Select Workspace
                </Text>
                <Text
                  as="p"
                  variant="paragraph-extra-small"
                  className="text-gray-500 dark:text-zinc-400 truncate"
                >
                  2 workspaces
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

            <DropdownMenuCheckboxItem
              checked={true}
              className="flex items-center gap-3 p-2 cursor-pointer rounded hover:bg-gray-100 dark:hover:bg-zinc-800 outline-none"
            >
              <img src={'/favicon.ico'} alt={''} className="w-6 h-6 rounded" />
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-gray-800 dark:text-white truncate">
                  name
                </p>
                <p className="text-xs text-gray-500 dark:text-zinc-400 truncate">
                  2 members
                </p>
              </div>
              <DropdownMenuItemIndicator>
                <Check className="w-4 h-4 text-blue-600 dark:text-blue-400 shrink-0" />
              </DropdownMenuItemIndicator>
            </DropdownMenuCheckboxItem>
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
