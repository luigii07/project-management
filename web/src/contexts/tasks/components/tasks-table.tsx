import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '../../../components/ui/table'
import { useProjectTasksMock } from '../../../mock/mock-tasks'
import { useSearchParams } from 'react-router'
import { TasksTableItem } from './tasks-table-item'
import Skeleton from '../../../components/ui/skeleton'

export function ProjectTasks() {
  const [searchParams] = useSearchParams()

  const { tasks, isLoadingTasks } = useProjectTasksMock(
    searchParams.get('id') as string
  )

  return (
    <div className="overflow-auto rounded-lg lg:border border-zinc-300 dark:border-zinc-800 transition-all duration-400">
      <div className="w-full">
        {/* Desktop/Table View */}
        <div className="hidden lg:block overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>
                  <div className="flex justify-center items-center">
                    <input
                      type="checkbox"
                      className="size-3 accent-zinc-600 dark:accent-zinc-500"
                    />
                  </div>
                </TableHead>
                <TableHead>Title</TableHead>
                <TableHead>Type</TableHead>
                <TableHead>Priority</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Assignee</TableHead>
                <TableHead>Due Date</TableHead>
              </TableRow>
            </TableHeader>

            <TableBody>
              {!isLoadingTasks &&
                tasks?.map((task) => (
                  <TasksTableItem key={task.id} task={task} />
                ))}

              {isLoadingTasks &&
                Array.from({ length: 5 }).map((_, index) => (
                  <TableRow key={`loading-tasks-${index}`}>
                    <TableCell className="flex justify-center">
                      <Skeleton className="size-3" rounded="full" />
                    </TableCell>
                    <TableCell>
                      <Skeleton className="w-52 h-4" />
                    </TableCell>
                    <TableCell>
                      <Skeleton className="w-28 h-4" />
                    </TableCell>
                    <TableCell>
                      <Skeleton className="w-16 h-6" />
                    </TableCell>
                    <TableCell>
                      <Skeleton className="w-24 h-6" />
                    </TableCell>
                    <TableCell className="flex items-center gap-2">
                      <Skeleton className="size-5" rounded="full" />
                      <Skeleton className="w-20 h-5" />
                    </TableCell>
                    <TableCell>
                      <Skeleton className="w-28 h-6" />
                    </TableCell>
                  </TableRow>
                ))}
            </TableBody>
          </Table>
        </div>

        <div className="lg:hidden flex flex-col gap-4"></div>
      </div>
    </div>
  )
}
