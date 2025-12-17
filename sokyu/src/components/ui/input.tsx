'use client'

import { forwardRef } from 'react'
import { cn } from '@/lib/utils'

export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  error?: boolean
}

const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ className, type = 'text', error, ...props }, ref) => {
    return (
      <input
        type={type}
        className={cn(
          'w-full rounded-xl border border-gray-200/50 bg-white/50 px-4 py-2.5',
          'placeholder:text-gray-400 dark:placeholder:text-gray-500',
          'focus:border-sky-300 focus:bg-white focus:outline-none focus:ring-2 focus:ring-sky-200',
          'dark:border-gray-700/50 dark:bg-slate-800/50 dark:focus:border-sky-600 dark:focus:bg-slate-800 dark:focus:ring-sky-800',
          'transition-all duration-200',
          error && 'border-red-300 focus:border-red-300 focus:ring-red-200',
          className
        )}
        ref={ref}
        {...props}
      />
    )
  }
)

Input.displayName = 'Input'

export { Input }

