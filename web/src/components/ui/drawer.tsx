import * as DrawerPrimitive from '@radix-ui/react-dialog'
import { twMerge } from 'tailwind-merge'

export const Drawer = DrawerPrimitive.Dialog

export const DrawerTrigger = DrawerPrimitive.Trigger

export const DrawerClose = DrawerPrimitive.Close

export function DrawerOverlay({
  className,
  ...props
}: React.ComponentProps<typeof DrawerPrimitive.Overlay>) {
  return (
    <DrawerPrimitive.Overlay
      className={twMerge(
        `
        fixed z-50 inset-0 bg-background-secondary/60 backdrop-blur-sm
        data-[state=open]:animate-in
        data-[state=open]:fade-in-0
        data-[state=closed]:animate-out
        data-[state=closed]:fade-out-0
      `,
        className,
      )}
      {...props}
    />
  )
}

export function DrawerContent({
  children,
  className,
  ...props
}: React.ComponentProps<typeof DrawerPrimitive.Content>) {
  return (
    <DrawerPrimitive.Portal>
      <DrawerOverlay />
      <DrawerPrimitive.Content
        className={twMerge(
          `
          fixed z-60 top-0 left-0 bottom-0 w-full max-w-3xs h-screen
          data-[state=open]:animate-in
          data-[state=open]:slide-in-from-left-full
          data-[state=open]:duration-200
          data-[state=closed]:animate-out
          data-[state=closed]:slide-out-to-left-full
          data-[state=closed]:duration-200
        `,
          className,
        )}
        {...props}
      >
        <div className="h-full bg-white dark:bg-zinc-950 border-r border-gray-200 dark:border-zinc-800">
          {children}
        </div>
      </DrawerPrimitive.Content>
    </DrawerPrimitive.Portal>
  )
}
