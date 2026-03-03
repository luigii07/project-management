import type { User } from '../../users/models/user'

export interface Comment {
  id: string
  content: string
  userId: string
  taskId: string
  createdAt: string
  user?: User
}
