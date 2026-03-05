import { create } from 'zustand'
import { persist, createJSONStorage } from 'zustand/middleware'
import type { Workspace } from '../contexts/workspaces/models/workspace'
import { dummyWorkspaces } from '../mock'

const LOCAL_STORAGE_KEY = '@project-mgt:current-workspace-id'

interface WorkspaceStore {
  currentWorkspaceId: string | null
  currentWorkspace: Workspace | null
  setCurrentWorkspace: (id: string) => void
  isLoading: boolean
}

export const useCurrentWorkspace = create<WorkspaceStore>()(
  persist(
    (set) => ({
      currentWorkspaceId: null,
      currentWorkspace: null,
      isLoading: true,

      setCurrentWorkspace: (id) => {
        const workspace = dummyWorkspaces.find((w) => w.id === id) || null
        set({
          currentWorkspaceId: id,
          currentWorkspace: workspace,
          isLoading: false,
        })
      },
    }),
    {
      name: LOCAL_STORAGE_KEY,
      storage: createJSONStorage(() => localStorage),
      partialize: (state) => ({
        currentWorkspaceId: state.currentWorkspaceId,
      }),
      onRehydrateStorage: () => (state) => {
        if (state?.currentWorkspaceId) {
          const workspace =
            dummyWorkspaces.find((w) => w.id === state.currentWorkspaceId) ||
            dummyWorkspaces[0] ||
            null

          state.currentWorkspace = workspace
          state.isLoading = false
        }
      },
    }
  )
)
