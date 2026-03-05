import type { User } from '../../users/models/user'

export type WorkspaceRole = 'ADMIN' | 'MEMBER'

export interface WorkspaceMember {
  id: string
  userId: string
  workspaceId: string
  message: string
  role: WorkspaceRole
  user: User
}
