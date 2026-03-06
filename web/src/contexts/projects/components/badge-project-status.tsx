import { tv, type VariantProps } from 'tailwind-variants'

export const badgeVariants = tv({
  base: 'font-sans transition-colors text-xs font-normal px-2 py-1 rounded inline-flex items-center',
  variants: {
    variant: {
      PLANNING: 'bg-zinc-200 text-zinc-800 dark:bg-zinc-600 dark:text-zinc-200',
      ACTIVE:
        'bg-emerald-200 text-emerald-800 dark:bg-emerald-500 dark:text-emerald-900',
      ON_HOLD:
        'bg-amber-200 text-amber-800 dark:bg-amber-500 dark:text-amber-900',
      COMPLETED:
        'bg-blue-200 text-blue-800 dark:bg-blue-500 dark:text-blue-900',
      CANCELLED: 'bg-red-200 text-red-800 dark:bg-red-500 dark:text-red-900',
    },
  },
  defaultVariants: {
    variant: 'PLANNING',
  },
})

interface BadgeProjectStatusProps
  extends React.ComponentProps<'span'>, VariantProps<typeof badgeVariants> {}

export function BadgeProjectStatus({
  variant,
  className,
  children,
  ...props
}: BadgeProjectStatusProps) {
  return (
    <span className={badgeVariants({ variant, className })} {...props}>
      {children}
    </span>
  )
}
