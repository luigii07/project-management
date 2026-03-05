import {
  Bug,
  CalendarIcon,
  GitCommit,
  MessageSquare,
  Square,
  Zap,
} from 'lucide-react'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '../../../components/ui/table'
import { useCurrentWorkspace } from '../../../stores/workspace-store'
import dayjs from 'dayjs'

const typeIcons = {
  BUG: { icon: Bug, color: 'text-red-600 dark:text-red-400' },
  FEATURE: { icon: Zap, color: 'text-blue-600 dark:text-blue-400' },
  TASK: { icon: Square, color: 'text-green-600 dark:text-green-400' },
  IMPROVEMENT: {
    icon: GitCommit,
    color: 'text-purple-600 dark:text-purple-400',
  },
  OTHER: { icon: MessageSquare, color: 'text-amber-600 dark:text-amber-400' },
}

const priorityTexts = {
  LOW: {
    background: 'bg-red-100 dark:bg-red-950',
    prioritycolor: 'text-red-600 dark:text-red-400',
  },
  MEDIUM: {
    background: 'bg-blue-100 dark:bg-blue-950',
    prioritycolor: 'text-blue-600 dark:text-blue-400',
  },
  HIGH: {
    background: 'bg-emerald-100 dark:bg-emerald-950',
    prioritycolor: 'text-emerald-600 dark:text-emerald-400',
  },
}

export function ProjectTasks() {
  const { currentWorkspace } = useCurrentWorkspace()

  const tasks = currentWorkspace?.projects[0].tasks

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
              {tasks?.map((task) => {
                const { icon: Icon, color } = typeIcons[task.type] || {}
                const { background, prioritycolor } =
                  priorityTexts[task.priority] || {}

                return (
                  <TableRow key={task.id}>
                    <TableCell>
                      <div className="flex justify-center items-center">
                        <input
                          type="checkbox"
                          className="size-3 accent-zinc-600 dark:accent-zinc-500"
                        />
                      </div>
                    </TableCell>

                    <TableCell>{task.title}</TableCell>

                    <TableCell>
                      <div className="flex items-center gap-2">
                        {Icon && <Icon className={`size-4 ${color}`} />}
                        <span className={`uppercase text-xs ${color}`}>
                          {task.type}
                        </span>
                      </div>
                    </TableCell>

                    <TableCell>
                      <span
                        className={`text-xs px-2 py-1 rounded ${background} ${prioritycolor}`}
                      >
                        {task.priority}
                      </span>
                    </TableCell>

                    <TableCell>
                      <select
                        name="status"
                        value={task.status}
                        className="group-hover:ring ring-zinc-100 outline-none px-2 pr-4 py-1 rounded text-sm text-zinc-900 dark:text-zinc-200 cursor-pointer"
                      >
                        <option value="TODO">To Do</option>
                        <option value="IN_PROGRESS">In Progress</option>
                        <option value="DONE">Done</option>
                      </select>
                    </TableCell>

                    <TableCell>
                      <div className="flex items-center gap-2">
                        <img
                          src={task.assignee?.image}
                          className="size-5 rounded-full"
                          alt="avatar"
                        />
                        {task.assignee?.name || '-'}
                      </div>
                    </TableCell>

                    <TableCell>
                      <div className="flex items-center gap-1 text-zinc-600 dark:text-zinc-400">
                        <CalendarIcon className="size-4" />
                        {dayjs(task.due_date).format('DD MMMM')}
                      </div>
                    </TableCell>
                  </TableRow>
                )
              })}
            </TableBody>
          </Table>
        </div>
      </div>
    </div>
  )
}
