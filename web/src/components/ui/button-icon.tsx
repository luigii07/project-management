import type React from 'react'
import { tv, type VariantProps } from 'tailwind-variants'
import { Loader, type LucideIcon } from 'lucide-react'

export const buttonIconVariants = tv({
  base: 'flex justify-center items-center outline-none cursor-pointer transition group',
  variants: {
    variant: {
      default: 'bg-blue-500 hover:bg-blue-600',
      outline:
        'border border-zinc-300 dark:border-zinc-700 hover:bg-zinc-200 dark:hover:bg-zinc-800',
      ghost: 'bg-transparent',
    },
    size: {
      md: 'size-9 rounded',
      lg: 'size-10 rounded',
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

export const buttonIconIconVariants = tv({
  base: 'transition-colors',
  variants: {
    variant: {
      default: 'stroke-white',
      outline: 'stroke-zinc-800 dark:stroke-zinc-200',
      ghost:
        'stroke-zinc-500 group-hover:stroke-zinc-900 dark:stroke-zinc-200 dark:group-hover:stroke-zinc-400',
    },
    size: {
      md: 'size-4',
      lg: 'size-5',
    },
  },
  defaultVariants: {
    variant: 'default',
    size: 'md',
  },
})

interface ButtonProps
  extends
    React.ComponentProps<'button'>,
    VariantProps<typeof buttonIconVariants> {
  icon: LucideIcon
}

export function ButtonIcon({
  variant,
  size,
  handling,
  disabled,
  className,
  icon: Icon,
  ...props
}: ButtonProps) {
  function renderIcon() {
    if (handling) {
      return (
        <Loader
          className={buttonIconIconVariants({
            variant,
            size,
            className: 'animate-spin',
          })}
        />
      )
    }

    if (Icon) {
      return <Icon className={buttonIconIconVariants({ variant, size })} />
    }
  }

  return (
    <button
      className={buttonIconVariants({
        variant,
        size,
        handling,
        disabled,
        className,
      })}
      {...props}
    >
      {renderIcon()}
    </button>
  )
}
