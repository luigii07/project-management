import Skeleton from '../../../components/ui/skeleton'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '../../../components/ui/table'
import type { WorkspaceMember } from '../models/workspace-member'
import { MembersDesktopTableRow } from './members-desktop-table-row'

interface MembersDesktopTableProps {
  users: WorkspaceMember[]
  isLoadingUsers: boolean
}

export function MembersDesktopTable({
  users,
  isLoadingUsers,
}: MembersDesktopTableProps) {
  return (
    <div className="hidden sm:block overflow-x-auto rounded-md border border-gray-200 dark:border-zinc-800 transition duration-400">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Name</TableHead>
            <TableHead>Email</TableHead>
            <TableHead>Role</TableHead>
          </TableRow>
        </TableHeader>

        <TableBody>
          {!isLoadingUsers &&
            users.map((user) => (
              <MembersDesktopTableRow key={user.id} user={user} />
            ))}

          {isLoadingUsers &&
            Array.from({ length: 5 }).map(() => (
              <TableRow>
                <TableCell className="flex items-center gap-3">
                  <Skeleton className="size-7" rounded="full" />
                  <Skeleton className="w-24 h-4" />
                </TableCell>

                <TableCell>
                  <Skeleton className="w-48 h-4" />
                </TableCell>

                <TableCell>
                  <Skeleton className="w-14 h-6" />
                </TableCell>
              </TableRow>
            ))}
        </TableBody>
      </Table>
    </div>
  )
}
