import type { LucideIcon } from 'lucide-react'
import { tv, type VariantProps } from 'tailwind-variants'
import { Text } from './text'
import { twMerge } from 'tailwind-merge'

export const inputWrapperVariants = tv({
  base: 'group',
})

export const inputVariants = tv({
  base: 'w-full rounded text-sm px-3 py-2 focus:outline-none transition duration-400',
  variants: {
    variant: {
      default:
        'border border-zinc-300 dark:border-zinc-700 dark:bg-zinc-900 text-zinc-900 dark:text-zinc-200 placeholder-zinc-400 dark:placeholder-zinc-500 focus:border-blue-500',
    },
    error: {
      true: 'border border-red-500 dark:border-red-500 focus:border-red-500',
    },
  },
  defaultVariants: {
    variant: 'default',
  },
})

export const inputIconVariants = tv({
  base: 'absolute left-3 top-1/2 -translate-y-1/2 size-4 transition-colors',
  variants: {
    variant: {
      default: 'text-zinc-500 dark:text-zinc-400',
    },
  },
  defaultVariants: {
    variant: 'default',
  },
})

export const inputLabelVariants = tv({
  base: 'transition-colors',
  variants: {
    variant: {
      default: 'inline-block mb-1',
    },
  },
  defaultVariants: {
    variant: 'default',
  },
})

interface InputProps
  extends React.ComponentProps<'input'>, VariantProps<typeof inputVariants> {
  icon?: LucideIcon
  label?: string
  errorMessage?: string
}

export function Input({
  icon: Icon,
  label,
  variant,
  errorMessage,
  className,
  ...props
}: InputProps) {
  return (
    <div className={inputWrapperVariants()}>
      {label && (
        <Text as="label" variant="label-small" className={inputLabelVariants()}>
          {label}
        </Text>
      )}

      <div className="relative space-y-10">
        {Icon && <Icon className={inputIconVariants({ variant })} />}

        <input
          type="email"
          className={inputVariants({
            variant,
            error: !!errorMessage,
            className: twMerge(`${Icon ? 'pl-10' : 'pl-3'}`, className),
          })}
          {...props}
        />
      </div>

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
