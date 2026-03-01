import React from 'react'
import { tv, type VariantProps } from 'tailwind-variants'

export const cardVariants = tv({
  base: 'rounded transition-all',
  variants: {
    variant: {
      default:
        'bg-white dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 hover:border-zinc-300 dark:hover:border-zinc-700 rounded-lg overflow-hidden',
    },
  },
  defaultVariants: {
    variant: 'default',
  },
})

interface CardProps
  extends React.ComponentProps<'div'>, VariantProps<typeof cardVariants> {
  as?: keyof React.JSX.IntrinsicElements
}

export default function Card({
  as = 'div',
  children,
  variant,
  className,
  ...props
}: CardProps) {
  return React.createElement(
    as,
    {
      className: cardVariants({ variant, className }),
      ...props,
    },
    children,
  )
}
