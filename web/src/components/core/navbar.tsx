import { MoonIcon, PanelLeft, SearchIcon, SunIcon } from 'lucide-react'
import { useThemeStore } from '../../stores/theme-store'
import { ButtonIcon } from '../ui/button-icon'
import { Input } from '../ui/input'
import { Drawer, DrawerContent, DrawerTrigger } from '../ui/drawer'
import { Sidebar } from './sidebar/sidebar'

interface NavbarProps {
  sidebarOpen: boolean
  setSidebarOpen: (state: boolean) => void
}

export function Navbar({ sidebarOpen, setSidebarOpen }: NavbarProps) {
  const { theme, toggleTheme } = useThemeStore()

  return (
    <div className="w-full bg-white dark:bg-zinc-900 border-b border-gray-200 dark:border-zinc-800 px-6 xl:px-16 py-3 shrink-0 transition-colors duration-400">
      <div className="flex items-center justify-between gap-2 max-w-6xl mx-auto">
        <div className="flex items-center gap-4 min-w-0 flex-1">
          <Drawer open={sidebarOpen} onOpenChange={setSidebarOpen}>
            <DrawerTrigger className="sm:hidden p-2 rounded-lg transition-colors text-gray-700 dark:text-white hover:bg-gray-100 dark:hover:bg-zinc-800">
              <PanelLeft size={20} />
            </DrawerTrigger>

            <DrawerContent>
              <Sidebar />
            </DrawerContent>
          </Drawer>

          <div className="relative flex-1 max-w-sm transition-colors duration-400">
            <Input
              icon={SearchIcon}
              placeholder="Buscar projetos, tarefas..."
              className="transition-colors duration-400"
            />
          </div>
        </div>

        <div className="flex items-center gap-3">
          <ButtonIcon
            variant="outline"
            onClick={toggleTheme}
            className="size-[38px]"
            icon={theme === 'light' ? SunIcon : MoonIcon}
          />

          {/* User Button */}
          {/* <UserButton /> */}
        </div>
      </div>
    </div>
  )
}
