import {
  CalendarIcon,
  ChevronLeft,
  ChevronRight,
  Clock,
  User,
} from 'lucide-react'
import { Text } from '../../../components/ui/text'
import React from 'react'
import { ButtonIcon } from '../../../components/ui/button-icon'
import {
  addMonths,
  eachDayOfInterval,
  endOfMonth,
  format,
  isBefore,
  isSameDay,
  startOfMonth,
  subMonths,
} from 'date-fns'
import type { Task } from '../../tasks/models/task'

interface ProjectCalendarProps {
  tasks: Task[]
}

const typeColors = {
  BUG: 'bg-red-200 text-red-800 dark:bg-red-500 dark:text-red-900',
  FEATURE: 'bg-blue-200 text-blue-800 dark:bg-blue-500 dark:text-blue-900',
  TASK: 'bg-green-200 text-green-800 dark:bg-green-500 dark:text-green-900',
  IMPROVEMENT:
    'bg-purple-200 text-purple-800 dark:bg-purple-500 dark:text-purple-900',
  OTHER: 'bg-amber-200 text-amber-800 dark:bg-amber-500 dark:text-amber-900',
}

const priorityBorders = {
  LOW: 'border-zinc-300 dark:border-zinc-600',
  MEDIUM: 'border-amber-300 dark:border-amber-500',
  HIGH: 'border-orange-300 dark:border-orange-500',
}

export function ProjectCalendar({ tasks }: ProjectCalendarProps) {
  const [selectedDate, setSelectedDate] = React.useState(new Date())
  const [currentMonth, setCurrentMonth] = React.useState(new Date())

  const today = new Date()

  function getTasksForDate(date: Date) {
    return tasks.filter((task) => isSameDay(task.due_date, date))
  }

  function handleMonthChange(direction: 'next' | 'prev') {
    setCurrentMonth((prev) =>
      direction === 'next' ? addMonths(prev, 1) : subMonths(prev, 1)
    )
  }

  const upcomingTasks = tasks
    .filter(
      (task) =>
        task.due_date &&
        !isBefore(task.due_date, today) &&
        task.status !== 'DONE'
    )
    .sort(
      (a, b) => new Date(a.due_date).getTime() - new Date(b.due_date).getTime()
    )
    .slice(0, 5)

  const overdueTasks = tasks.filter(
    (task) =>
      task.due_date && isBefore(task.due_date, today) && task.status !== 'DONE'
  )

  const daysInMonth = eachDayOfInterval({
    start: startOfMonth(currentMonth),
    end: endOfMonth(currentMonth),
  })

  return (
    <div className="grid lg:grid-cols-3 gap-6">
      {/* Calendar View */}
      <div className="lg:col-span-2 ">
        <div className="not-dark:bg-white dark:bg-linear-to-br dark:from-zinc-800/70 dark:to-zinc-900/50 border border-zinc-300 dark:border-zinc-800 rounded-lg p-4">
          <div className="flex items-center justify-between mb-4">
            <Text
              as="h2"
              variant="paragraph-medium"
              className="flex gap-2 items-center max-sm:hidden"
            >
              <CalendarIcon className="size-5" /> Task Calendar
            </Text>

            <div className="flex items-center gap-1">
              <ButtonIcon
                icon={ChevronLeft}
                variant="ghost"
                size="lg"
                onClick={() => handleMonthChange('prev')}
              />

              <span className="text-zinc-900 dark:text-white">
                {format(currentMonth, 'MMMM yyyy')}
              </span>

              <ButtonIcon
                icon={ChevronRight}
                variant="ghost"
                size="lg"
                onClick={() => handleMonthChange('next')}
              />
            </div>
          </div>

          <div className="grid grid-cols-7 text-xs text-zinc-600 dark:text-zinc-400 mb-2 text-center">
            {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map((day) => (
              <div key={day}>{day}</div>
            ))}
          </div>

          <div className="grid grid-cols-7 gap-2">
            {daysInMonth.map((day) => {
              const dayTasks = getTasksForDate(day)
              const isSelected = isSameDay(day, selectedDate)
              const hasOverdue = dayTasks.some((task) =>
                isBefore(task.due_date, today)
              )

              return (
                <button
                  key={day.toString()}
                  onClick={() => setSelectedDate(day)}
                  className={`sm:h-14 rounded-md flex flex-col items-center justify-center text-sm
                ${isSelected ? 'bg-blue-200 text-blue-900 dark:bg-blue-600 dark:text-white' : 'bg-zinc-50 text-zinc-900 dark:bg-zinc-800/40 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-700'}
                ${hasOverdue ? 'border border-red-300 dark:border-red-500' : ''}`}
                >
                  <span>{format(day, 'd')}</span>
                  {dayTasks.length > 0 && (
                    <span className="text-[10px] text-blue-700 dark:text-blue-400">
                      {dayTasks.length} tasks
                    </span>
                  )}
                </button>
              )
            })}
          </div>
        </div>

        {/* Tasks for Selected Day */}
        {getTasksForDate(selectedDate).length > 0 && (
          <div className=" not-dark:bg-white mt-6 dark:bg-linear-to-br dark:from-zinc-800/70 dark:to-zinc-900/50 border border-zinc-300 dark:border-zinc-800 rounded-lg p-4">
            <Text as="h3" className="text-lg mb-3">
              Tasks for {format(selectedDate, 'MMM d, yyyy')}
            </Text>
            <div className="space-y-3">
              {getTasksForDate(selectedDate).map((task) => (
                <div
                  key={task.id}
                  className={`bg-zinc-50 dark:bg-zinc-800/40 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition p-4 rounded border-l-4 ${priorityBorders[task.priority]}`}
                >
                  <div className="flex justify-between mb-2">
                    <Text
                      as="h4"
                      variant="paragraph-medium"
                      className="font-medium"
                    >
                      {task.title}
                    </Text>
                    <span
                      className={`px-2 py-0.5 rounded text-xs ${typeColors[task.type]}`}
                    >
                      {task.type}
                    </span>
                  </div>
                  <Text
                    as="div"
                    variant="paragraph-extra-small"
                    className="flex justify-between text-zinc-600 dark:text-zinc-400"
                  >
                    <span className="capitalize">
                      {task.priority.toLowerCase()} priority
                    </span>
                    {task.assignee && (
                      <span className="flex items-center gap-1">
                        <User className="w-3 h-3" />
                        {task.assignee.name}
                      </span>
                    )}
                  </Text>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Sidebar */}
      <div className="space-y-6">
        {/* Upcoming Tasks */}
        <div className="bg-white dark:bg-zinc-950 dark:bg-linear-to-br dark:from-zinc-800/70 dark:to-zinc-900/50 border border-zinc-300 dark:border-zinc-800 rounded-lg p-4">
          <Text
            as="h3"
            variant="paragraph-small"
            className="flex items-center gap-2 mb-3"
          >
            <Clock className="w-4 h-4" /> Upcoming Tasks
          </Text>
          {upcomingTasks.length === 0 ? (
            <Text
              as="p"
              variant="paragraph-small"
              className="text-zinc-500 dark:text-zinc-400 text-center"
            >
              No upcoming tasks
            </Text>
          ) : (
            <div className="space-y-2">
              {upcomingTasks.map((task) => (
                <div
                  key={task.id}
                  className="bg-zinc-50 dark:bg-zinc-800/40 hover:bg-zinc-100 dark:hover:bg-zinc-800 p-3 rounded-lg transition"
                >
                  <div className="flex justify-between items-start text-sm">
                    <Text as="p" className="text-zinc-900 dark:text-white">
                      {task.title}
                    </Text>
                    <span
                      className={`text-xs px-2 py-0.5 rounded ${typeColors[task.type]}`}
                    >
                      {task.type}
                    </span>
                  </div>
                  <Text
                    as="p"
                    variant="paragraph-extra-small"
                    className="text-zinc-600 dark:text-zinc-400"
                  >
                    {format(task.due_date, 'MMM d')}
                  </Text>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Overdue Tasks */}
        {overdueTasks.length > 0 && (
          <div className="bg-white dark:bg-zinc-950  border border-red-300 dark:border-red-500 border-l-4 rounded-lg p-4">
            <Text
              as="h3"
              variant="paragraph-small"
              className="text-red-700 dark:text-red-400 flex items-center gap-2 mb-3"
            >
              <Clock className="w-4 h-4" /> Overdue Tasks ({overdueTasks.length}
              )
            </Text>
            <div className="space-y-2">
              {overdueTasks.slice(0, 5).map((task) => (
                <div
                  key={task.id}
                  className="bg-red-50 dark:bg-red-900/20 hover:bg-red-100 dark:hover:bg-red-900/30 p-3 rounded-lg transition"
                >
                  <div className="flex justify-between text-sm text-zinc-900 dark:text-white">
                    <Text>{task.title}</Text>
                    <Text
                      variant="paragraph-extra-small"
                      className="px-2 py-0.5 rounded bg-red-200 dark:bg-red-500 text-red-900 dark:text-red-900"
                    >
                      {task.type}
                    </Text>
                  </div>
                  <Text
                    as="p"
                    variant="paragraph-extra-small"
                    className="text-red-600 dark:text-red-300"
                  >
                    Due {format(task.due_date, 'MMM d')}
                  </Text>
                </div>
              ))}
              {overdueTasks.length > 3 && (
                <Text
                  as="p"
                  variant="paragraph-extra-small"
                  className="text-zinc-500 dark:text-zinc-400 text-center"
                >
                  +{overdueTasks.length - 3} more
                </Text>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
