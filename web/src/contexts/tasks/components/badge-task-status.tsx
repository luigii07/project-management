import { tv, type VariantProps } from 'tailwind-variants'

export const badgeTaskStatusVariants = tv({
  base: 'font-sans transition-colors text-xs font-normal px-2 py-1 rounded inline-flex items-center',
  variants: {
    variant: {
      TODO: 'bg-zinc-200 text-zinc-800 dark:bg-zinc-600 dark:text-zinc-200',
      IN_PROGRESS:
        'bg-amber-200 text-amber-800 dark:bg-amber-500 dark:text-amber-900',
      DONE: 'bg-emerald-200 text-emerald-800 dark:bg-emerald-500 dark:text-emerald-900',
    },
  },
  defaultVariants: {
    variant: 'TODO',
  },
})

interface BadgeTaskStatusProps
  extends
    React.ComponentProps<'span'>,
    VariantProps<typeof badgeTaskStatusVariants> {}

export function BadgeTaskStatus({
  variant,
  className,
  children,
  ...props
}: BadgeTaskStatusProps) {
  return (
    <span
      className={badgeTaskStatusVariants({ variant, className })}
      {...props}
    >
      {children}
    </span>
  )
}
