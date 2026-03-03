import type { User } from '../../users/models/user'

export type TaskStatus = 'TODO' | 'IN_PROGRESS' | 'DONE'

export type TaskType = 'TASK' | 'BUG' | 'FEATURE' | 'IMPROVEMENT' | 'OTHER'

export type Priority = 'LOW' | 'MEDIUM' | 'HIGH'

export interface Task {
  id: string
  projectId: string
  title: string
  description: string | null
  status: TaskStatus
  type: TaskType
  priority: Priority
  assigneeId: string
  due_date: string
  createdAt: string
  updatedAt: string
  assignee?: User
  comments: Comment[]
}
