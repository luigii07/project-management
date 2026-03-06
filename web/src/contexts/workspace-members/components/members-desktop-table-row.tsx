import { TableCell, TableRow } from '../../../components/ui/table'
import { Text } from '../../../components/ui/text'
import type { WorkspaceMember } from '../models/workspace-member'

interface MembersDesktopTableRowProps {
  user: WorkspaceMember
}

export function MembersDesktopTableRow({ user }: MembersDesktopTableRowProps) {
  return (
    <TableRow>
      <TableCell className="flex items-center gap-3">
        <img
          src={user.user.image}
          alt={user.user.name}
          className="size-7 rounded-full bg-gray-200 dark:bg-zinc-800"
        />
        <Text
          as="p"
          variant="paragraph-small"
          className="text-zinc-800 dark:text-white truncate"
        >
          {user.user?.name || 'Unknown User'}
        </Text>
      </TableCell>

      <TableCell className='whitespace-nowrap text-sm text-gray-500 dark:text-zinc-400"'>
        {user.user.email}
      </TableCell>

      <TableCell className="whitespace-nowrap">
        <span
          className={`px-2 py-1 text-xs rounded-md ${
            user.role === 'ADMIN'
              ? 'bg-purple-100 dark:bg-purple-500/20 text-purple-500 dark:text-purple-400'
              : 'bg-gray-200 dark:bg-zinc-700 text-gray-700 dark:text-zinc-300'
          }`}
        >
          {user.role || 'User'}
        </span>
      </TableCell>
    </TableRow>
  )
}
