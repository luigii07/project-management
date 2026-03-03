import type { LucideIcon } from 'lucide-react'
import type React from 'react'
import { NavLink } from 'react-router'
import { Text } from '../../ui/text'

interface NavItemProps extends React.ComponentProps<typeof NavLink> {
  name: string
  icon: LucideIcon
}

export function NavItem({ to, name, icon: Icon, ...props }: NavItemProps) {
  return (
    <NavLink
      to={to}
      className={({ isActive }) =>
        `
          flex items-center gap-3 py-2 px-4 text-gray-800 dark:text-zinc-100 cursor-pointer rounded transition-all duration-400
          ${isActive ? 'bg-gray-100 dark:bg-zinc-800/60' : 'hover:bg-gray-50 dark:hover:bg-zinc-800/60'}
        `
      }
      {...props}
    >
      <Icon size={16} />
      <Text variant="paragraph-small" className="truncate">
        {name}
      </Text>
    </NavLink>
  )
}
