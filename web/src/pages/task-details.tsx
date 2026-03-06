import { dummyUsers } from '../mock'
import type { Task } from '../contexts/tasks/models/task'
import type { Project } from '../contexts/projects/models/project'
import { useCommentsMock } from '../mock/mock-comments'
import { useSearchParams } from 'react-router'
import { useProjectMock } from '../mock/mock-projects'
import { useTaskMock } from '../mock/mock-tasks'
import { CommentsChatbox } from '../contexts/comments/components/comments-chatbox'
import { TaskInfo } from '../contexts/tasks/components/task-info'
import { ProjectInfo } from '../contexts/projects/components/project-info'

export function TaskDetails() {
  const user = dummyUsers[0]

  const [searchParams] = useSearchParams()

  const { comments, isLoadingComments } = useCommentsMock(
    searchParams.get('taskId') as string
  )

  const { project, isLoadingProject } = useProjectMock(
    searchParams.get('projectId') as string
  )

  const { task, isLoadingTask } = useTaskMock(
    searchParams.get('taskId') as string
  )

  return (
    <div className="flex flex-col-reverse lg:flex-row gap-6 sm:p-4 text-gray-900 dark:text-zinc-100 max-w-6xl mx-auto">
      {/* Left: Comments / Chatbox */}
      <div className="w-full lg:w-2/3">
        <CommentsChatbox
          comments={comments}
          isLoadingComments={isLoadingComments}
          currentUser={user}
        />
      </div>

      {/* Right: Task + Project Info */}
      <div className="w-full lg:w-1/2 flex flex-col gap-6">
        {/* Task Info */}
        <TaskInfo task={task as Task} isLoadingTask={isLoadingTask} />

        {/* Project Info */}
        <ProjectInfo
          project={project as Project}
          isLoadingProject={isLoadingProject}
        />
      </div>
    </div>
  )
}
