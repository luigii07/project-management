import { twMerge } from 'tailwind-merge'
import Divider from '../../ui/divider'
import { WorkspaceDropdown } from './workspace-dropdown'
import { Nav } from './nav'
import { MyTasksSidebar } from './my-tasks-sidebar'
import { ProjectSidebar } from './project-sidebar'

export function Sidebar({
  className,
  ...props
}: React.ComponentProps<'aside'>) {
  return (
    <aside
      className={twMerge(
        'bg-white dark:bg-zinc-900 w-68 flex flex-col h-screen border-r border-gray-200 dark:border-zinc-800 transition-colors duration-400',
        className
      )}
      {...props}
    >
      <WorkspaceDropdown />

      <Divider className="transition-colors duration-400" />

      <div className="flex-1 overflow-y-scroll scrollbar-none flex flex-col">
        <div>
          <Nav />

          <MyTasksSidebar />
          <ProjectSidebar />
        </div>
      </div>
    </aside>
  )
}
