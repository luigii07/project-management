import { tv, type VariantProps } from 'tailwind-variants'

export const skeletonVariants = tv({
  base: 'animate-pulse bg-zinc-200 dark:bg-zinc-800 pointer-events-none transition-colors duration-400',
  variants: {
    rounded: {
      xs: 'rounded',
      sm: 'rounded-sm',
      md: 'rounded-md',
      lg: 'rounded-lg',
      full: 'rounded-full',
    },
  },
  defaultVariants: {
    rounded: 'sm',
  },
})

interface SkeletonProps
  extends React.ComponentProps<'div'>, VariantProps<typeof skeletonVariants> {}

export default function Skeleton({
  rounded,
  className,
  ...props
}: SkeletonProps) {
  return <div className={skeletonVariants({ rounded, className })} {...props} />
}
