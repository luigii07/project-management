import { CalendarIcon, MessageCircle, PenIcon } from 'lucide-react'
import { Text } from '../components/ui/text'
import type { Comment } from '../contexts/comments/models/comment'
import { dummyUsers, dummyWorkspaces } from '../mock'
import dayjs from 'dayjs'
import { Textarea } from '../components/ui/textarea'
import { Button } from '../components/ui/button'
import Divider from '../components/ui/divider'

export function TaskDetails() {
  const user = dummyUsers[0]
  const comments: Comment[] = []
  const project = dummyWorkspaces[0].projects[0]
  const task = dummyWorkspaces[0].projects[0].tasks[0]

  return (
    <div className="flex flex-col-reverse lg:flex-row gap-6 sm:p-4 text-gray-900 dark:text-zinc-100 max-w-6xl mx-auto">
      {/* Left: Comments / Chatbox */}
      <div className="w-full lg:w-2/3">
        <div className="p-5 rounded-md border border-gray-300 dark:border-zinc-800  flex flex-col lg:h-[80vh]">
          <Text
            as="h2"
            variant="heading-small"
            className="flex items-center gap-2 mb-4"
          >
            <MessageCircle className="size-5" /> Task Discussion (
            {comments.length})
          </Text>

          <div className="flex-1 md:overflow-y-scroll scrollbar-none">
            {comments.length > 0 ? (
              <div className="flex flex-col gap-4 mb-6 mr-2">
                {comments.map((comment) => (
                  <div
                    key={comment.id}
                    className={`sm:max-w-4/5 dark:bg-linear-to-br dark:from-zinc-800 dark:to-zinc-900 border border-gray-300 dark:border-zinc-700 p-3 rounded-md ${comment.user?.id === user?.id ? 'ml-auto' : 'mr-auto'}`}
                  >
                    <div className="flex items-center gap-2 mb-1 text-sm text-gray-500 dark:text-zinc-400">
                      <img
                        src={comment.user?.image}
                        alt="avatar"
                        className="size-5 rounded-full"
                      />
                      <Text variant="paragraph-medium" className="font-medium">
                        {comment.user?.name}
                      </Text>
                      <Text className="text-xs text-gray-400 dark:text-zinc-600">
                        •{' '}
                        {dayjs(comment.createdAt).format('dd MMM yyyy, HH:mm')}
                      </Text>
                    </div>
                    <Text as="p" variant="paragraph-small">
                      {comment.content}
                    </Text>
                  </div>
                ))}
              </div>
            ) : (
              <Text
                as="p"
                variant="paragraph-small"
                className="text-gray-600 dark:text-zinc-500 mb-4"
              >
                No comments yet. Be the first!
              </Text>
            )}
          </div>

          {/* Add Comment */}
          <div className="flex flex-col sm:flex-row items-start sm:items-end gap-3">
            <Textarea className="w-full" placeholder="Write a comment..." />
            <Button>Post</Button>
          </div>
        </div>
      </div>

      {/* Right: Task + Project Info */}
      <div className="w-full lg:w-1/2 flex flex-col gap-6">
        {/* Task Info */}
        <div className="p-5 rounded-md bg-white dark:bg-zinc-900 border border-gray-300 dark:border-zinc-800 ">
          <div className="mb-3">
            <Text
              as="h1"
              className="text-lg font-medium text-gray-900 dark:text-zinc-100"
            >
              {task.title}
            </Text>
            <div className="flex flex-wrap gap-2 mt-2">
              <span className="px-2 py-0.5 rounded bg-zinc-200 dark:bg-zinc-700 text-zinc-900 dark:text-zinc-300 text-xs">
                {task.status}
              </span>
              <span className="px-2 py-0.5 rounded bg-blue-200 dark:bg-blue-900 text-blue-900 dark:text-blue-300 text-xs">
                {task.type}
              </span>
              <span className="px-2 py-0.5 rounded bg-green-200 dark:bg-emerald-900 text-green-900 dark:text-emerald-300 text-xs">
                {task.priority}
              </span>
            </div>
          </div>

          {task.description && (
            <Text
              as="p"
              variant="paragraph-small"
              className="text-gray-600 dark:text-zinc-400 leading-relaxed mb-4"
            >
              {task.description}
            </Text>
          )}

          <Divider className="my-3" />

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm text-gray-700 dark:text-zinc-300">
            <div className="flex items-center gap-2">
              <img
                src={task.assignee?.image}
                className="size-5 rounded-full"
                alt="avatar"
              />
              {task.assignee?.name || 'Unassigned'}
            </div>
            <div className="flex items-center gap-2">
              <CalendarIcon className="size-4 text-gray-500 dark:text-zinc-500" />
              Due : {dayjs(task.due_date).format('DD MMM YYYY')}
            </div>
          </div>
        </div>

        {/* Project Info */}
        {project && (
          <div className="p-4 rounded-md bg-white dark:bg-zinc-900 text-zinc-700 dark:text-zinc-200 border border-gray-300 dark:border-zinc-800 ">
            <Text className="text-xl font-medium mb-4">Project Details</Text>
            <Text as="h2" className="flex items-center gap-2">
              {' '}
              <PenIcon className="size-4" /> {project.name}
            </Text>
            <Text as="p" variant="paragraph-extra-small" className="mt-3">
              Project Start Date:{' '}
              {dayjs(project.start_date).format('DD MMM YYYY')}
            </Text>
            <Text
              as="div"
              className="flex flex-wrap gap-4 text-sm text-gray-500 dark:text-zinc-400 mt-3"
            >
              <span>Status: {project.status}</span>
              <span>Priority: {project.priority}</span>
              <span>Progress: {project.progress}%</span>
            </Text>
          </div>
        )}
      </div>
    </div>
  )
}
