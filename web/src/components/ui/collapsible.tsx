import * as CollapsiblePrimitive from '@radix-ui/react-collapsible'
import type React from 'react'
import { twMerge } from 'tailwind-merge'

export const CollapsibleRoot = CollapsiblePrimitive.Root

export function CollapsibleTrigger({
  children,
  className,
  ...props
}: React.ComponentProps<typeof CollapsiblePrimitive.Trigger>) {
  return (
    <CollapsiblePrimitive.Trigger
      className={twMerge('w-full', className)}
      {...props}
    >
      {children}
    </CollapsiblePrimitive.Trigger>
  )
}

export function CollapsibleContent({
  children,
  className,
  ...props
}: React.ComponentProps<typeof CollapsiblePrimitive.Content>) {
  return (
    <CollapsiblePrimitive.Content
      className={twMerge(
        `
          overflow-hidden
          transition-all
          duration-300
          ease-in-out
          data-[state=open]:animate-collapsible-down
          data-[state=closed]:animate-collapsible-up
          data-[state=open]:opacity-100
          data-[state=closed]:opacity-0
          data-[state=open]:scale-y-100
          data-[state=closed]:scale-y-95
        `,
        className
      )}
      {...props}
    >
      {children}
    </CollapsiblePrimitive.Content>
  )
}
