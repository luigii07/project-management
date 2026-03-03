import type { Task } from '../../tasks/models/task'
import type { User } from '../../users/models/user'

export type Priority = 'LOW' | 'MEDIUM' | 'HIGH'

export type ProjectStatus =
  | 'ACTIVE'
  | 'PLANNING'
  | 'COMPLETED'
  | 'ON_HOLD'
  | 'CANCELLED'

export interface ProjectMember {
  id: string
  userId: string
  projectId: string
  user: User
}

export interface Project {
  id: string
  name: string
  description: string | null
  priority: Priority
  status: ProjectStatus
  start_date: string | null
  end_date: string | null
  team_lead: string
  workspaceId: string
  progress: number
  createdAt: string
  updatedAt: string
  tasks: Task[]
  members: ProjectMember[]
}
