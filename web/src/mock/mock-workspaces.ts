import type { Workspace } from '../contexts/workspaces/models/workspace'
import { useCurrentWorkspace } from '../stores/workspace-store'
import workspace_img_default from '../assets/workspace_img_default.png'
import { mockProjects } from './mock-projects'
import { mockTasks } from './mock-tasks'
import { dummyUsers } from '../mock'

export const mockWorkspaces: Workspace[] = [
  {
    id: 'org_1',
    name: 'Corp Workspace',
    slug: 'corp-workspace',
    description: null,
    ownerId: 'user_3',
    createdAt: '2025-10-13T06:55:44.423Z',
    image_url: workspace_img_default,
    updatedAt: '2025-10-13T07:17:36.890Z',
    owner: dummyUsers[2],
    members: [
      {
        id: 'f5d37afc-c287-4bd8-a607-b50d20837234',
        userId: 'user_3',
        workspaceId: 'org_2',
        message: '',
        role: 'ADMIN',
        user: dummyUsers[2],
      },
      {
        id: 'f5c04fe5-a0f5-4d34-bcf6-ea54dce1b546',
        userId: 'user_1',
        workspaceId: 'org_2',
        message: '',
        role: 'ADMIN',
        user: dummyUsers[0],
      },
    ],
  },
  {
    id: 'org_2',
    name: 'Cloud Ops Hub',
    slug: 'cloud-ops-hub',
    description: null,
    ownerId: 'user_3',
    createdAt: '2025-10-13T08:19:36.035Z',
    image_url: workspace_img_default,
    updatedAt: '2025-10-13T08:19:36.035Z',
    owner: dummyUsers[2],
    members: [
      {
        id: 'f5d37afc-c287-4bd8-a607-b50d20837234',
        userId: 'user_3',
        workspaceId: 'org_2',
        message: '',
        role: 'ADMIN',
        user: dummyUsers[2],
      },
      {
        id: 'f5c04fe5-a0f5-4d34-bcf6-ea54dce1b546',
        userId: 'user_1',
        workspaceId: 'org_2',
        message: '',
        role: 'ADMIN',
        user: dummyUsers[0],
      },
      {
        id: '9b29463a-e828-4d4e-9d64-8e57a3ad1a90',
        userId: 'user_2',
        workspaceId: 'org_2',
        message: '',
        role: 'ADMIN',
        user: dummyUsers[1],
      },
    ],
  },
]

export function useWorkspacesMock() {
  return {
    workspaces: mockWorkspaces,
    isLoadingWorkspaces: false,
  }
}

export function useWorkspaceMock(workspaceId: string) {
  const workspace = mockWorkspaces.find(
    (workspace) => workspace.id === workspaceId
  )

  return {
    workspace,
    isLoadingWorkspace: true,
  }
}

export function useWorkspaceStatsMock() {
  const { currentWorkspaceId } = useCurrentWorkspace()

  const currentWorkspace = mockWorkspaces.find(
    (workspace) => workspace.id === currentWorkspaceId
  )

  const workspaceProjects = mockProjects.filter(
    (project) => project.workspaceId === currentWorkspaceId
  )

  const projectTasks = workspaceProjects.flatMap((project) =>
    mockTasks.filter((task) => task.projectId === project.id)
  )

  return {
    stats: {
      totalProjects: workspaceProjects.length,

      activeProjects: workspaceProjects.filter(
        (project) =>
          project.status !== 'CANCELLED' && project.status !== 'COMPLETED'
      ).length,

      completedProjects: workspaceProjects.filter(
        (project) => project.status === 'COMPLETED'
      ).length,

      myTasks: projectTasks.filter(
        (task) => task.assignee?.email === currentWorkspace?.owner.email
      ).length,

      overdueIssues: projectTasks.filter(
        (task) => new Date(task.due_date) < new Date()
      ).length,
    },
    isLoadingStats: false,
  }
}
