import * as SelectPrimitive from '@radix-ui/react-select'
import { twMerge } from 'tailwind-merge'
import { ChevronDown, Check } from 'lucide-react'
import type React from 'react'
import { Text } from './text'

export const Select = SelectPrimitive.Root

export const SelectGroup = SelectPrimitive.Group

export const SelectValue = SelectPrimitive.Value

export function SelectTrigger({
  className,
  children,
  ...props
}: React.ComponentProps<typeof SelectPrimitive.Trigger>) {
  return (
    <SelectPrimitive.Trigger
      className={twMerge(
        `
        flex items-center justify-between
        w-full rounded text-sm px-3 py-2
        border border-zinc-300 dark:border-zinc-700
        dark:bg-zinc-900
        text-zinc-900 dark:text-zinc-200
        placeholder-zinc-400 dark:placeholder-zinc-500
        focus:outline-none focus:border-blue-500
        transition-colors
      data-placeholder:text-zinc-400 dark:data-placeholder:text-zinc-500
      `,
        className
      )}
      {...props}
    >
      <>
        {children}
        <SelectPrimitive.Icon>
          <ChevronDown className="size-4 text-zinc-500 dark:text-zinc-400" />
        </SelectPrimitive.Icon>
      </>
    </SelectPrimitive.Trigger>
  )
}

export function SelectContent({
  className,
  children,
  position = 'popper',
  ...props
}: React.ComponentProps<typeof SelectPrimitive.Content>) {
  return (
    <SelectPrimitive.Portal>
      <SelectPrimitive.Content
        position={position}
        sideOffset={4}
        className={twMerge(
          `
          relative z-100 min-w-32 overflow-hidden
          rounded border border-zinc-300 dark:border-zinc-700
          bg-white dark:bg-zinc-900
          text-zinc-900 dark:text-zinc-200
          shadow-md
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
        <SelectPrimitive.Viewport
          className={twMerge(
            'p-1',
            position === 'popper' &&
              'h-(--radix-select-trigger-height) w-(--radix-select-trigger-width)'
          )}
        >
          {children}
        </SelectPrimitive.Viewport>
      </SelectPrimitive.Content>
    </SelectPrimitive.Portal>
  )
}

export function SelectItem({
  className,
  children,
  ...props
}: React.ComponentProps<typeof SelectPrimitive.Item>) {
  return (
    <SelectPrimitive.Item
      className={twMerge(
        `
        relative flex w-full cursor-default select-none items-center
        rounded-sm py-1.5 px-2 text-sm outline-none
      focus:bg-zinc-100 dark:focus:bg-zinc-800
        data-disabled:pointer-events-none data-disabled:opacity-50
      `,
        className
      )}
      {...props}
    >
      <SelectPrimitive.ItemText>{children}</SelectPrimitive.ItemText>
      <span className="absolute right-2 flex size-3.5 items-center justify-center">
        <SelectPrimitive.ItemIndicator>
          <Check className="size-4 text-blue-500" />
        </SelectPrimitive.ItemIndicator>
      </span>
    </SelectPrimitive.Item>
  )
}

export function SelectLabel({
  className,
  children,
  ...props
}: React.ComponentProps<typeof SelectPrimitive.Label>) {
  return (
    <SelectPrimitive.Label
      className={twMerge('px-2 py-1.5 text-xs font-medium', className)}
      {...props}
    >
      <Text variant="label-small" className="text-zinc-500 dark:text-zinc-400">
        {children}
      </Text>
    </SelectPrimitive.Label>
  )
}

export function SelectSeparator({
  className,
  ...props
}: React.ComponentProps<typeof SelectPrimitive.Separator>) {
  return (
    <SelectPrimitive.Separator
      className={twMerge(
        '-mx-1 my-1 h-px bg-zinc-200 dark:bg-zinc-700',
        className
      )}
      {...props}
    />
  )
}

interface SelectRootProps extends React.ComponentProps<
  typeof SelectPrimitive.Root
> {
  label?: string
  errorMessage?: string
}

export function SelectRoot({
  label,
  errorMessage,
  children,
  ...props
}: SelectRootProps) {
  return (
    <div className="group">
      {label && (
        <Text as="label" variant="label-small" className="inline-block mb-1">
          {label}
        </Text>
      )}

      <Select {...props}>{children}</Select>

      {errorMessage && (
        <Text
          variant="paragraph-extra-small"
          className="text-red-500 dark:text-red-500"
        >
          {errorMessage}
        </Text>
      )}
    </div>
  )
}
