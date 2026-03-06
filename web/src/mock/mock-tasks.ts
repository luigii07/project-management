import type { Task } from '../contexts/tasks/models/task'
import { useCurrentWorkspace } from '../stores/workspace-store'
import { mockProjects } from './mock-projects'
import { mockUsers } from './mock-users'

export const mockTasks: Task[] = [
  {
    id: '24ca6d74-7d32-41db-a257-906a90bca8f4',
    projectId: '4d0f6ef3-e798-4d65-a864-00d9f8085c51',
    title: 'Design Dashboard UI',
    description: 'Create a modern, responsive CRM dashboard layout.',
    status: 'IN_PROGRESS',
    type: 'FEATURE',
    priority: 'HIGH',
    assigneeId: 'user_1',
    due_date: '2026-10-31T00:00:00.000Z',
    createdAt: '2025-10-13T08:04:04.084Z',
    updatedAt: '2025-10-13T08:04:04.084Z',
    assignee: mockUsers[0],
    comments: [],
  },
  {
    id: '9dbd5f04-5a29-4232-9e8c-a1d8e4c566df',
    projectId: '4d0f6ef3-e798-4d65-a864-00d9f8085c51',
    title: 'Integrate Email API',
    description: 'Set up SendGrid integration for email campaigns.',
    status: 'TODO',
    type: 'TASK',
    priority: 'MEDIUM',
    assigneeId: 'user_2',
    due_date: '2025-11-30T00:00:00.000Z',
    createdAt: '2025-10-13T08:10:31.922Z',
    updatedAt: '2025-10-13T08:10:31.922Z',
    assignee: mockUsers[1],
    comments: [],
  },
  {
    id: '0e6798ad-8a1d-4bca-b0cd-8199491dbf03',
    projectId: '4d0f6ef3-e798-4d65-a864-00d9f8085c51',
    title: 'Fix Duplicate Contact Bug',
    description: 'Duplicate records appear when importing CSV files.',
    status: 'TODO',
    type: 'BUG',
    priority: 'HIGH',
    assigneeId: 'user_1',
    due_date: '2025-12-05T00:00:00.000Z',
    createdAt: '2025-10-13T08:11:33.779Z',
    updatedAt: '2025-10-13T08:11:33.779Z',
    assignee: mockUsers[0],
    comments: [],
  },
  {
    id: '7989b4cc-1234-4816-a1d9-cc86cd09596a',
    projectId: '4d0f6ef3-e798-4d65-a864-00d9f8085c51',
    title: 'Add Role-Based Access Control (RBAC)',
    description: 'Define user roles and permissions for the dashboard.',
    status: 'IN_PROGRESS',
    type: 'IMPROVEMENT',
    priority: 'MEDIUM',
    assigneeId: 'user_2',
    due_date: '2025-12-20T00:00:00.000Z',
    createdAt: '2025-10-13T08:12:35.146Z',
    updatedAt: '2025-10-13T08:12:35.146Z',
    assignee: mockUsers[1],
    comments: [],
  },

  {
    id: 'a51bd102-6789-4e60-81ba-57768c63b7db',
    projectId: 'e5f0a667-e883-41c4-8c87-acb6494d6341',
    title: 'Create New Logo Concepts',
    description: 'Sketch and finalize 3 logo concepts for client review.',
    status: 'IN_PROGRESS',
    type: 'FEATURE',
    priority: 'MEDIUM',
    assigneeId: 'user_2',
    due_date: '2025-10-31T00:00:00.000Z',
    createdAt: '2025-10-13T08:16:19.936Z',
    updatedAt: '2025-10-13T08:16:19.936Z',
    assignee: mockUsers[1],
    comments: [],
  },
  {
    id: 'c7cafc09-5138-4918-9277-5ab94b520410',
    projectId: 'e5f0a667-e883-41c4-8c87-acb6494d6341',
    title: 'Update Typography System',
    description: 'Introduce new font hierarchy with responsive scaling.',
    status: 'TODO',
    type: 'IMPROVEMENT',
    priority: 'MEDIUM',
    assigneeId: 'user_1',
    due_date: '2025-11-15T00:00:00.000Z',
    createdAt: '2025-10-13T08:17:36.730Z',
    updatedAt: '2025-10-13T08:17:36.730Z',
    assignee: mockUsers[0],
    comments: [],
  },
  {
    id: '53883b41-1912-460e-8501-43363ff3f5d4',
    projectId: 'e5f0a667-e883-41c4-8c87-acb6494d6341',
    title: 'Client Feedback Integration',
    description: 'Implement client-requested adjustments to the brand guide.',
    status: 'TODO',
    type: 'TASK',
    priority: 'LOW',
    assigneeId: 'user_2',
    due_date: '2025-10-31T00:00:00.000Z',
    createdAt: '2025-10-13T08:18:16.611Z',
    updatedAt: '2025-10-13T08:18:16.611Z',
    assignee: mockUsers[1],
    comments: [],
  },
  {
    id: 'fc8ac710-ad12-4508-b934-9d59dea01872',
    projectId: 'c45e93ec-2f68-4f07-af4b-aa84f1bd407c',
    title: 'Security Audit',
    description: 'Run container vulnerability scans and review IAM roles.',
    status: 'TODO',
    type: 'OTHER',
    priority: 'MEDIUM',
    assigneeId: 'user_3',
    due_date: '2025-12-10T00:00:00.000Z',
    createdAt: '2025-10-13T09:05:59.062Z',
    updatedAt: '2025-10-13T09:05:59.062Z',
    assignee: mockUsers[2],
    comments: [],
  },
  {
    id: '1cd6f85d-889a-4a5b-901f-ed8fa221d62b',
    projectId: 'c45e93ec-2f68-4f07-af4b-aa84f1bd407c',
    title: 'Set Up EKS Cluster',
    description: 'Provision EKS cluster on AWS and configure nodes.',
    status: 'TODO',
    type: 'TASK',
    priority: 'HIGH',
    assigneeId: 'user_1',
    due_date: '2025-12-15T00:00:00.000Z',
    createdAt: '2025-10-13T09:04:58.859Z',
    updatedAt: '2025-10-13T09:04:58.859Z',
    assignee: mockUsers[0],
    comments: [],
  },
  {
    id: '8125eeac-196d-4797-8b14-21260f46abcc',
    projectId: 'c45e93ec-2f68-4f07-af4b-aa84f1bd407c',
    title: 'Implement CI/CD with GitHub Actions',
    description: 'Add build, test, and deploy steps using GitHub Actions.',
    status: 'TODO',
    type: 'TASK',
    priority: 'MEDIUM',
    assigneeId: 'user_2',
    due_date: '2025-10-31T00:00:00.000Z',
    createdAt: '2025-10-13T09:05:25.518Z',
    updatedAt: '2025-10-13T09:05:25.518Z',
    assignee: mockUsers[1],
    comments: [],
  },

  {
    id: '8836edf0-b4d7-4eec-a170-960d715a0b7f',
    projectId: 'b190343f-a7b1-4a40-b483-ecc59835cba3',
    title: 'Migrate to Playwright 1.48',
    description: 'Update scripts to use latest Playwright features.',
    status: 'IN_PROGRESS',
    type: 'IMPROVEMENT',
    priority: 'HIGH',
    assigneeId: 'user_1',
    due_date: '2025-10-31T00:00:00.000Z',
    createdAt: '2025-10-13T09:09:15.029Z',
    updatedAt: '2025-10-13T09:09:15.029Z',
    assignee: mockUsers[0],
    comments: [],
  },
  {
    id: 'ce3dc378-f959-42f4-b12b-4c6cae6195c9',
    projectId: 'b190343f-a7b1-4a40-b483-ecc59835cba3',
    title: 'Parallel Test Execution',
    description: 'Enable concurrent test runs across CI pipelines.',
    status: 'TODO',
    type: 'TASK',
    priority: 'MEDIUM',
    assigneeId: 'user_2',
    due_date: '2025-11-28T00:00:00.000Z',
    createdAt: '2025-10-13T09:09:55.827Z',
    updatedAt: '2025-10-13T09:09:55.827Z',
    assignee: mockUsers[1],
    comments: [],
  },
  {
    id: 'e01fda50-8818-4635-bcb6-9cde5c140b3d',
    projectId: 'b190343f-a7b1-4a40-b483-ecc59835cba3',
    title: 'Visual Snapshot Comparison',
    description: 'Implement screenshot diffing for UI regression detection.',
    status: 'TODO',
    type: 'FEATURE',
    priority: 'LOW',
    assigneeId: 'user_1',
    due_date: '2025-11-20T00:00:00.000Z',
    createdAt: '2025-10-13T09:10:27.049Z',
    updatedAt: '2025-10-13T09:10:27.049Z',
    assignee: mockUsers[0],
    comments: [],
  },
]

export function useMyStasksMock(userId: string) {
  const { currentWorkspaceId } = useCurrentWorkspace()

  const workspaceProjects = mockProjects.filter(
    (project) => project.workspaceId === currentWorkspaceId
  )

  const tasks = workspaceProjects.flatMap((project) =>
    mockTasks.filter((task) => project.id === task.projectId)
  )

  const myTasks = tasks.filter((task) => task.assigneeId === userId)

  return {
    myTasks,
    isLoadingMyTasks: false,
  }
}

export function useTasksMock() {
  const { currentWorkspaceId } = useCurrentWorkspace()

  const workspaceProjects = mockProjects.filter(
    (project) => project.workspaceId === currentWorkspaceId
  )

  const tasks = workspaceProjects.flatMap((project) =>
    mockTasks.filter((task) => project.id === task.projectId)
  )

  return {
    tasks,
    isLoadingTasks: false,
  }
}

export function useProjectTasksMock(projectId: string) {
  return {
    tasks: mockTasks.filter((task) => task.projectId === projectId),
    isLoadingTasks: true,
  }
}

export function useTaskMock(taskId: string) {
  return {
    task: mockTasks.find((task) => task.id === taskId),
    isLoadingTask: false,
  }
}
