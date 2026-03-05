import * as TabsPrimitive from '@radix-ui/react-tabs'
import type React from 'react'
import { twMerge } from 'tailwind-merge'

export const TabsRoot = TabsPrimitive.Root

export const TabsList = TabsPrimitive.List

export const TabsTrigger = TabsPrimitive.Trigger

export function TabsContent({
  className,
  children,
  ...props
}: React.ComponentProps<typeof TabsPrimitive.Content>) {
  return (
    <TabsPrimitive.Content
      className={twMerge(
        'animate-in fade-in-0 slide-in-from-left-4 duration-300',
        className
      )}
      {...props}
    >
      {children}
    </TabsPrimitive.Content>
  )
}
