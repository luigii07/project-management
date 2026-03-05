import type { Project } from '../../projects/models/project'
import type { User } from '../../users/models/user'
import type { WorkspaceMember } from '../../workspace-members/models/workspace-member'

export interface Workspace {
  id: string
  name: string
  slug: string
  description: string | null
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  settings: Record<string, any> // Json no Prisma
  ownerId: string
  createdAt: string
  image_url: string
  updatedAt: string
  members: WorkspaceMember[]
  projects: Project[]
  owner: User
}
