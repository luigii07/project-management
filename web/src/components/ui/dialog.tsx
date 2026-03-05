import * as DialogPrimitive from '@radix-ui/react-dialog'
import { twMerge } from 'tailwind-merge'
import Card from './card'
import type React from 'react'
import { Text } from './text'
import { ButtonIcon } from './button-icon'
import { X } from 'lucide-react'

export const Dialog = DialogPrimitive.Dialog

export const DialogTrigger = DialogPrimitive.Trigger

export const DialogClose = DialogPrimitive.Close

export function DialogOverlay({
  className,
  ...props
}: React.ComponentProps<typeof DialogPrimitive.Overlay>) {
  return (
    <DialogPrimitive.Overlay
      className={twMerge(
        `
        fixed z-50 inset-0 bg-background-secondary/60 backdrop-blur-sm
        data-[state=open]:animate-in
        data-[state=open]:fade-in-0
        data-[state=closed]:animate-out
        data-[state=closed]:fade-out-0
      `,
        className
      )}
      {...props}
    />
  )
}

export function DialogContent({
  children,
  className,
  ...props
}: React.ComponentProps<typeof DialogPrimitive.Content>) {
  return (
    <DialogPrimitive.Portal>
      <DialogOverlay />
      <DialogPrimitive.Content
        className={`
          fixed z-60 top-1/2 left-1/2 -translate-1/2 w-full max-w-lg
          data-[state=open]:animate-in
          data-[state=open]:fade-in-0
          data-[state=open]:slide-in-from-bottom-[48%]
          data-[state=closed]:animate-out
          data-[state=closed]:fade-out-0
          data-[state=closed]:slide-out-to-bottom-[48%]
        `}
        {...props}
      >
        <Card variant="default" className={twMerge('', className)}>
          {children}
        </Card>
      </DialogPrimitive.Content>
    </DialogPrimitive.Portal>
  )
}

export function DialogHeader({
  className,
  children,
  ...props
}: React.ComponentProps<'header'>) {
  return (
    <header className={twMerge('relative', className)} {...props}>
      {children}
    </header>
  )
}

export function DialogTitle({
  children,
  ...props
}: React.ComponentProps<typeof DialogPrimitive.Title>) {
  return (
    <div className="flex items-center gap-3">
      <DialogPrimitive.Title asChild {...props}>
        <Text
          variant="heading-medium"
          className="flex-1 inline-flex items-center"
        >
          {children}
        </Text>
      </DialogPrimitive.Title>

      <DialogClose className="absolute top-1 right-1" asChild>
        <ButtonIcon icon={X} size="lg" variant="ghost" />
      </DialogClose>
    </div>
  )
}

export function DialogDescription({
  children,
  ...props
}: React.ComponentProps<typeof DialogPrimitive.Description>) {
  return (
    <DialogPrimitive.Description asChild {...props}>
      <Text
        variant="paragraph-small"
        className="text-text-zinc-600 dark:text-zinc-400 mb-4 flex-1"
      >
        {children}
      </Text>
    </DialogPrimitive.Description>
  )
}

export function DialogBody({
  children,
  ...props
}: React.ComponentProps<'div'>) {
  return <div {...props}>{children}</div>
}

export function DialogFooter({
  children,
  ...props
}: React.ComponentProps<'div'>) {
  return (
    <div {...props}>
      <footer className="flex justify-end items-center gap-3 py-2">
        {children}
      </footer>
    </div>
  )
}
