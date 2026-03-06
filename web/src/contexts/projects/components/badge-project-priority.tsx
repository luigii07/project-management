import { tv, type VariantProps } from 'tailwind-variants'

export const priorityBadgeVariants = tv({
  base: '',
  variants: {
    variant: {
      LOW: 'border-zinc-300 text-zinc-600 dark:border-zinc-600 dark:text-zinc-400',
      MEDIUM:
        'border-amber-300 text-amber-700 dark:border-amber-500 dark:text-amber-400',
      HIGH: 'border-green-300 text-green-700 dark:border-green-500 dark:text-green-400',
    },
  },
  defaultVariants: {
    variant: 'LOW',
  },
})

interface BadgeProjectPriorityProps
  extends
    React.ComponentProps<'span'>,
    VariantProps<typeof priorityBadgeVariants> {}

export function BadgeProjectPriority({
  variant,
  className,
  children,
  ...props
}: BadgeProjectPriorityProps) {
  return (
    <span className={priorityBadgeVariants({ variant, className })} {...props}>
      {children}
    </span>
  )
}
