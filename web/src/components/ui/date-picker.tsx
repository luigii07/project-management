import { tv, type VariantProps } from 'tailwind-variants'
import { Text } from './text'
import { twMerge } from 'tailwind-merge'
import { CalendarIcon } from 'lucide-react'

export const datePickerVariants = tv({
  base: 'w-full rounded text-sm px-3 py-2 focus:outline-none transition-colors',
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

export const datePickerWrapperVariants = tv({
  base: 'relative',
})

export const datePickerIconVariants = tv({
  base: 'absolute right-3 top-1/2 -translate-y-1/2 size-4 pointer-events-none',
  variants: {
    variant: {
      default: 'text-zinc-500 dark:text-zinc-400',
    },
  },
  defaultVariants: {
    variant: 'default',
  },
})

export const datePickerLabelVariants = tv({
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

interface DatePickerProps
  extends
    React.ComponentProps<'input'>,
    VariantProps<typeof datePickerVariants> {
  label?: string
  errorMessage?: string
  icon?: boolean
}

export function DatePicker({
  label,
  variant,
  errorMessage,
  className,
  icon = true,
  ...props
}: DatePickerProps) {
  return (
    <div className="group">
      {label && (
        <Text
          as="label"
          variant="label-small"
          className={datePickerLabelVariants()}
        >
          {label}
        </Text>
      )}

      <div className={datePickerWrapperVariants()}>
        <input
          type="date"
          className={datePickerVariants({
            variant,
            error: !!errorMessage,
            className: twMerge(
              'appearance-none [&::-webkit-calendar-picker-indicator]:opacity-0 [&::-webkit-calendar-picker-indicator]:absolute [&::-webkit-calendar-picker-indicator]:inset-0 [&::-webkit-calendar-picker-indicator]:w-full [&::-webkit-calendar-picker-indicator]:h-full [&::-webkit-calendar-picker-indicator]:cursor-pointer',
              icon && 'pr-10',
              className,
            ),
          })}
          {...props}
        />

        {icon && (
          <CalendarIcon className={datePickerIconVariants({ variant })} />
        )}
      </div>

      {errorMessage && (
        <Text
          variant="paragraph-extra-small"
          className="text-red-500 dark:text-red-500 mt-1"
        >
          {errorMessage}
        </Text>
      )}
    </div>
  )
}
