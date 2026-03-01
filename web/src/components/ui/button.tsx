import type React from 'react'
import { tv, type VariantProps } from 'tailwind-variants'
import { Text } from './text'
import { Loader, type LucideIcon } from 'lucide-react'

export const buttonVariants = tv({
  base: 'flex justify-center items-center gap-2 outline-none cursor-pointer transition',
  variants: {
    variant: {
      default: 'bg-blue-500 hover:bg-blue-600',
      outline:
        'border border-zinc-300 dark:border-zinc-700 hover:bg-zinc-200 dark:hover:bg-zinc-800',
      ghost: 'bg-transparent',
    },
    size: {
      md: 'h-9 px-5 py-2 rounded',
    },
    handling: {
      true: 'pointer-events-none',
    },
    disabled: {
      true: 'pointer-events-none opacity-50',
    },
  },
  defaultVariants: {
    variant: 'default',
    size: 'md',
  },
})

export const buttonTextVariants = tv({
  variants: {
    variant: {
      default: 'text-white',
      outline: 'text-zinc-800',
      ghost:
        'text-zinc-500 group-hover:text-zinc-900 dark:text-zinc-200 dark:group-hover:text-zinc-400',
    },
    size: {
      md: 'text-sm',
    },
  },
  defaultVariants: {
    variant: 'default',
    size: 'md',
  },
})

export const buttonIconVariants = tv({
  variants: {
    variant: {
      default: 'stroke-white',
      outline: 'stroke-zinc-800',
      ghost:
        'stroke-zinc-500 group-hover:stroke-zinc-900 dark:stroke-zinc-200 dark:group-hover:stroke-zinc-400',
    },
    size: {
      md: 'size-4',
    },
  },
  defaultVariants: {
    variant: 'default',
    size: 'md',
  },
})

interface ButtonProps
  extends React.ComponentProps<'button'>, VariantProps<typeof buttonVariants> {
  icon?: LucideIcon
}

export function Button({
  variant,
  size,
  handling,
  disabled,
  className,
  children,
  icon: Icon,
  ...props
}: ButtonProps) {
  function renderIcon() {
    if (handling) {
      return (
        <Loader
          className={buttonIconVariants({
            variant,
            size,
            className: 'animate-spin',
          })}
        />
      )
    }

    if (Icon) {
      return <Icon className={buttonIconVariants({ variant, size })} />
    }
  }

  return (
    <button
      className={buttonVariants({
        variant,
        size,
        handling,
        disabled,
        className,
      })}
      {...props}
    >
      {renderIcon()}

      <Text
        variant="paragraph-small"
        className={buttonTextVariants({ variant, size })}
      >
        {children}
      </Text>
    </button>
  )
}
