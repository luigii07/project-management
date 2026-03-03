import {
  FolderOpenIcon,
  LayoutDashboardIcon,
  SettingsIcon,
  UsersIcon,
} from 'lucide-react'
import { Text } from '../../ui/text'
import { NavItem } from './nav-item'

export function Nav() {
  const menuItems = [
    { name: 'Dashboard', href: '/', icon: LayoutDashboardIcon },
    { name: 'Projects', href: '/projects', icon: FolderOpenIcon },
    { name: 'Team', href: '/team', icon: UsersIcon },
  ]

  return (
    <nav className="p-4 space-y-1">
      {menuItems.map((item) => (
        <NavItem
          to={item.href}
          key={item.name}
          name={item.name}
          icon={item.icon}
        />
      ))}
      <button className="flex w-full items-center gap-3 py-2 px-4 text-gray-800 dark:text-zinc-100 cursor-pointer rounded hover:bg-gray-50 dark:hover:bg-zinc-800/60 transition-all">
        <SettingsIcon size={16} />
        <Text variant="paragraph-small" className="truncate">
          Settings
        </Text>
      </button>
    </nav>
  )
}
