import React from 'react'
import { Navbar } from '../components/core/navbar'
import { Sidebar } from '../components/core/sidebar/sidebar'
import { Outlet } from 'react-router'

export function AppLayout() {
  const [open, setOpen] = React.useState(false)

  return (
    <div className="flex bg-white dark:bg-zinc-950 text-gray-900 dark:text-slate-100 transition-colors duration-400">
      <Sidebar className="hidden sm:block" />
      <div className="flex-1 flex flex-col h-screen">
        <Navbar sidebarOpen={open} setSidebarOpen={setOpen} />

        <div className="flex-1 h-full p-6 xl:p-10 xl:px-16 overflow-y-auto">
          <Outlet />
        </div>
      </div>
    </div>
  )
}
