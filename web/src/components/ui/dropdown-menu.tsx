import * as DropdownMenuPrimitive from '@radix-ui/react-dropdown-menu'
import type React from 'react'
import { twMerge } from 'tailwind-merge'

export const DropdownMenu = DropdownMenuPrimitive.DropdownMenu

export const DropdownMenuLabel = DropdownMenuPrimitive.Label

export const DropdownMenuTrigger = DropdownMenuPrimitive.Trigger

export const DropdownMenuCheckboxItem = DropdownMenuPrimitive.CheckboxItem

export const DropdownMenuItemIndicator = DropdownMenuPrimitive.ItemIndicator

export function DropdownMenuContent({
  className,
  children,
  ...props
}: React.ComponentProps<typeof DropdownMenuPrimitive.Content>) {
  return (
    <DropdownMenuPrimitive.Portal>
      <DropdownMenuPrimitive.Content
        sideOffset={4}
        className={twMerge(
          `
            w-(--radix-dropdown-menu-trigger-width) bg-white dark:bg-zinc-900 border border-gray-200 dark:border-zinc-700 rounded shadow-lg top-full left-0 overflow-hidden z-100           
            data-[state=open]:animate-in
            data-[state=open]:fade-in-0
            data-[state=open]:zoom-in-95
            data-[state=closed]:animate-out
            data-[state=closed]:fade-out-0
            data-[state=closed]:zoom-out-95
          `,
          className
        )}
        {...props}
      >
        {children}
      </DropdownMenuPrimitive.Content>
    </DropdownMenuPrimitive.Portal>
  )
}
