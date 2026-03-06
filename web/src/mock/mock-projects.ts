import type { Project } from '../contexts/projects/models/project'
import { useCurrentWorkspace } from '../stores/workspace-store'
import { mockUsers } from './mock-users'

export const mockProjects: Project[] = [
  {
    id: '4d0f6ef3-e798-4d65-a864-00d9f8085c51',
    name: 'LaunchPad CRM',
    description:
      'A next-gen CRM for startups to manage customer pipelines, analytics, and automation.',
    priority: 'HIGH',
    status: 'COMPLETED',
    start_date: '2025-10-10T00:00:00.000Z',
    end_date: '2026-02-28T00:00:00.000Z',
    team_lead: 'user_3',
    workspaceId: 'org_1',
    progress: 65,
    createdAt: '2025-10-13T08:01:35.491Z',
    updatedAt: '2025-10-13T08:01:45.620Z',
    members: [
      {
        id: '17dc3764-737f-4584-9b54-d1a3b401527d',
        userId: 'user_1',
        projectId: '4d0f6ef3-e798-4d65-a864-00d9f8085c51',
        user: mockUsers[0],
      },
      {
        id: '774b0f38-7fd7-431a-b3bd-63262f036ca9',
        userId: 'user_2',
        projectId: '4d0f6ef3-e798-4d65-a864-00d9f8085c51',
        user: mockUsers[1],
      },
      {
        id: '573354b2-6649-4c7e-b4cc-7c94c93df340',
        userId: 'user_3',
        projectId: '4d0f6ef3-e798-4d65-a864-00d9f8085c51',
        user: mockUsers[2],
      },
    ],
  },
  {
    id: 'e5f0a667-e883-41c4-8c87-acb6494d6341',
    name: 'Brand Identity Overhaul',
    description:
      'Rebranding client products with cohesive color palettes and typography systems.',
    priority: 'MEDIUM',
    status: 'ACTIVE',
    start_date: '2025-10-18T00:00:00.000Z',
    end_date: '2026-03-10T00:00:00.000Z',
    team_lead: 'user_3',
    workspaceId: 'org_1',
    progress: 25,
    createdAt: '2025-10-13T08:15:27.895Z',
    updatedAt: '2025-10-13T08:16:32.157Z',
    members: [
      {
        id: '32ad603e-c290-4f6e-860b-10212e1b080d',
        userId: 'user_1',
        projectId: 'e5f0a667-e883-41c4-8c87-acb6494d6341',
        user: mockUsers[0],
      },
      {
        id: '10e8e546-ac59-474a-a3fc-768795810c65',
        userId: 'user_2',
        projectId: 'e5f0a667-e883-41c4-8c87-acb6494d6341',
        user: mockUsers[1],
      },
      {
        id: '5a1f3c12-fcb2-40ef-91ee-dbd582219a8b',
        userId: 'user_3',
        projectId: 'e5f0a667-e883-41c4-8c87-acb6494d6341',
        user: mockUsers[2],
      },
    ],
  },
  {
    id: 'c45e93ec-2f68-4f07-af4b-aa84f1bd407c',
    name: 'Kubernetes Migration',
    description:
      'Migrate the monolithic app infrastructure to Kubernetes for scalability.',
    priority: 'HIGH',
    status: 'CANCELLED',
    start_date: '2025-10-15T00:00:00.000Z',
    end_date: '2026-01-20T00:00:00.000Z',
    team_lead: 'user_3',
    workspaceId: 'org_2',
    progress: 0,
    createdAt: '2025-10-13T09:04:30.225Z',
    updatedAt: '2025-10-13T09:04:30.225Z',
    members: [
      {
        id: '511552d5-eddd-4b12-a60d-fad0821682a7',
        userId: 'user_3',
        projectId: 'c45e93ec-2f68-4f07-af4b-aa84f1bd407c',
        user: mockUsers[2],
      },
      {
        id: '79c364eb-eca5-4056-bea9-46c2f54efe4c',
        userId: 'user_1',
        projectId: 'c45e93ec-2f68-4f07-af4b-aa84f1bd407c',
        user: mockUsers[0],
      },
      {
        id: '5fcbda36-d327-4615-bb38-d871a014fe52',
        userId: 'user_2',
        projectId: 'c45e93ec-2f68-4f07-af4b-aa84f1bd407c',
        user: mockUsers[1],
      },
    ],
  },
  {
    id: 'b190343f-a7b1-4a40-b483-ecc59835cba3',
    name: 'Project: Automated Regression Suite',
    description:
      'Selenium + Playwright hybrid test framework for regression testing.',
    priority: 'MEDIUM',
    status: 'ON_HOLD',
    start_date: '2025-10-03T00:00:00.000Z',
    end_date: '2025-10-15T00:00:00.000Z',
    team_lead: 'user_3',
    workspaceId: 'org_2',
    progress: 0,
    createdAt: '2025-10-13T09:08:30.202Z',
    updatedAt: '2025-10-13T09:08:30.202Z',
    members: [
      {
        id: '1a0d5a66-c2ca-4294-9735-f3bd287500fa',
        userId: 'user_3',
        projectId: 'b190343f-a7b1-4a40-b483-ecc59835cba3',
        user: mockUsers[2],
      },
      {
        id: '5ea89fe0-64b5-4737-a379-a9d89790ea3a',
        userId: 'user_1',
        projectId: 'b190343f-a7b1-4a40-b483-ecc59835cba3',
        user: mockUsers[0],
      },
      {
        id: '320b617a-165e-42ec-8065-05da2d10b622',
        userId: 'user_2',
        projectId: 'b190343f-a7b1-4a40-b483-ecc59835cba3',
        user: mockUsers[1],
      },
    ],
  },
]

export function useProjectsMock() {
  const { currentWorkspaceId } = useCurrentWorkspace()

  const filteredProjects = mockProjects.filter(
    (project) => project.workspaceId === currentWorkspaceId
  )

  return {
    projects: filteredProjects,
    isLoadingProjects: false,
  }
}

export function useProjectMock(projectId: string) {
  return {
    project: mockProjects.find((project) => project.id === projectId),
    isLoadingProject: true,
  }
}
