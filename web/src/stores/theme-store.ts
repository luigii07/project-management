import { create } from 'zustand'

const LOCAL_STORAGE_KEY = 'project-management-theme'

type Theme = 'light' | 'dark'

interface ThemeStore {
  theme: Theme
  toggleTheme: () => void
}

function initializeTheme(): Theme {
  const storedTheme = localStorage.getItem(LOCAL_STORAGE_KEY) as Theme | null
  const initialTheme = storedTheme || 'light'

  if (initialTheme === 'dark') {
    document.documentElement.classList.add('dark')
  } else {
    document.documentElement.classList.remove('dark')
  }

  return initialTheme
}

export const useThemeStore = create<ThemeStore>((set, get) => ({
  theme: initializeTheme(),

  toggleTheme: () => {
    const theme = get().theme === 'light' ? 'dark' : 'light'
    localStorage.setItem(LOCAL_STORAGE_KEY, theme)

    if (theme === 'dark') {
      document.documentElement.classList.add('dark')
    } else {
      document.documentElement.classList.remove('dark')
    }

    set({ theme })
  },
}))
