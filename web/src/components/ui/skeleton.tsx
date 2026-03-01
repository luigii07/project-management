import { tv, type VariantProps } from 'tailwind-variants'

export const skeletonVariants = tv({
  base: 'animate-pulse bg-zinc-200 dark:bg-zinc-800 pointer-events-none',
  variants: {
    size: {
      sm: 'rounded-sm',
      lg: 'rounded-lg',
      full: 'rounded-full',
    },
  },
  defaultVariants: {
    size: 'sm',
  },
})

interface SkeletonProps
  extends React.ComponentProps<'div'>, VariantProps<typeof skeletonVariants> {}

export default function Skeleton({ size, className, ...props }: SkeletonProps) {
  return <div className={skeletonVariants({ size, className })} {...props} />
}
