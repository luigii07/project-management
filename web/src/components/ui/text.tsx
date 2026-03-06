import React from 'react'
import { tv, type VariantProps } from 'tailwind-variants'

const textVariants = tv({
  base: 'font-sans text-zinc-900 dark:text-zinc-200 transition-colors duration-400',
  variants: {
    variant: {
      'heading-extra-large': 'text-3xl font-bold',
      'heading-large': 'text-2xl font-semibold',
      'heading-medium': 'text-xl font-medium',
      'heading-small': 'text-base font-semibold',
      'heading-extra-small': 'text-sm font-semibold',
      'paragraph-medium': 'text-base font-normal',
      'paragraph-small': 'text-sm font-normal',
      'paragraph-extra-small': 'text-xs font-normal',
      'label-small': 'text-sm font-medium',
      'label-extra-small': 'text-xs font-normal uppercase',
    },
  },
  defaultVariants: {
    variant: 'paragraph-small',
  },
})

interface TextProps extends VariantProps<typeof textVariants> {
  as?: keyof React.JSX.IntrinsicElements
  children?: React.ReactNode
  className?: string
}

export function Text({
  as = 'span',
  children,
  className,
  variant,
  ...props
}: TextProps) {
  return React.createElement(
    as,
    {
      className: textVariants({ variant, className }),
      ...props,
    },
    children
  )
}
