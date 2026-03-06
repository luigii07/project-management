import type { User } from '../../users/models/user'
import type { WorkspaceMember } from '../../workspace-members/models/workspace-member'

export interface Workspace {
  id: string
  name: string
  slug: string
  description: string | null
  ownerId: string
  createdAt: string
  image_url: string
  updatedAt: string
  members: WorkspaceMember[]
  owner: User
}
