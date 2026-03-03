import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import type { Workspace } from '../contexts/workspaces/models/workspace'
import { dummyWorkspaces } from '../mock'

const LOCAL_STORAGE_KEY = '@project-mgt:current-workspace-id'

interface WorkspaceStore {
  currentWorkspaceId: string
  currentWorkspace: Workspace | null
  setCurrentWorkspace: (id: string) => void
}

export const useCurrentWorkspace = create<WorkspaceStore>()(
  persist(
    (set) => {
      const initialId = dummyWorkspaces[0]?.id || 'org_1'

      return {
        currentWorkspaceId: initialId,
        currentWorkspace:
          dummyWorkspaces.find((w) => w.id === initialId) || null,

        setCurrentWorkspace: (id) => {
          const workspace = dummyWorkspaces.find((w) => w.id === id) || null
          set({
            currentWorkspaceId: id,
            currentWorkspace: workspace,
          })
        },
      }
    },
    {
      name: LOCAL_STORAGE_KEY,
      partialize: (state) => ({ currentWorkspaceId: state.currentWorkspaceId }),
    }
  )
)
