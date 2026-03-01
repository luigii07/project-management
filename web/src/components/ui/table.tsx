import { twMerge } from 'tailwind-merge'

export function Table({ className, ...props }: React.ComponentProps<'table'>) {
  return (
    <div className="w-full">
      <div className="block overflow-x-auto">
        <table
          className={twMerge(
            'min-w-full text-sm text-left not-dark:bg-white text-zinc-900 dark:text-zinc-300',
            className,
          )}
          {...props}
        />
      </div>
    </div>
  )
}

export function TableHeader({
  className,
  ...props
}: React.ComponentProps<'thead'>) {
  return (
    <thead
      className={twMerge(
        'text-xs uppercase dark:bg-zinc-800/70 text-zinc-500 dark:text-zinc-400',
        className,
      )}
      {...props}
    />
  )
}

export function TableBody({
  className,
  ...props
}: React.ComponentProps<'tbody'>) {
  return (
    <tbody
      className={twMerge(
        '[&_tr]:border-t [&_tr]:border-zinc-300 [&_tr]:dark:border-zinc-800 [&_tr]:hover:bg-zinc-50 [&_tr]:dark:hover:bg-zinc-700 [&_tr]:transition-all [&_tr]:cursor-pointer [&_tr]:group',
        className,
      )}
      {...props}
    />
  )
}

export function TableRow({ className, ...props }: React.ComponentProps<'tr'>) {
  return <tr className={twMerge('', className)} {...props} />
}

export function TableHead({ className, ...props }: React.ComponentProps<'th'>) {
  return <th className={twMerge('px-4 py-3', className)} {...props} />
}

export function TableCell({ className, ...props }: React.ComponentProps<'td'>) {
  return <td className={twMerge('px-4 py-3', className)} {...props} />
}
