import { tv, type VariantProps } from 'tailwind-variants'
import { Text } from './text'
import { twMerge } from 'tailwind-merge'

export const textareaWrapperVariants = tv({
  base: 'group',
})

export const textareaVariants = tv({
  base: 'w-full rounded text-sm px-3 py-2 focus:outline-none transition-colors min-h-24 resize-y',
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

export const textareaLabelVariants = tv({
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

interface TextareaProps
  extends
    React.ComponentProps<'textarea'>,
    VariantProps<typeof textareaVariants> {
  label?: string
  errorMessage?: string
}

export function Textarea({
  label,
  variant,
  errorMessage,
  className,
  ...props
}: TextareaProps) {
  return (
    <div className={textareaWrapperVariants({ className })}>
      <Text
        as="label"
        variant="label-small"
        className={textareaLabelVariants()}
      >
        {label}
      </Text>

      <div className="flex">
        <textarea
          className={textareaVariants({
            variant,
            error: !!errorMessage,
            className: twMerge('px-3'),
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
