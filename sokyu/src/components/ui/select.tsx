'use client'

import { forwardRef } from 'react'
import { cn } from '@/lib/utils'
import { ChevronDown } from 'lucide-react'

export interface SelectProps extends React.SelectHTMLAttributes<HTMLSelectElement> {
  error?: boolean
  options: { value: string; label: string }[]
}

const Select = forwardRef<HTMLSelectElement, SelectProps>(
  ({ className, error, options, ...props }, ref) => {
    return (
      <div className="relative">
        <select
          className={cn(
            'w-full appearance-none rounded-xl border border-gray-200/50 bg-white/50 px-4 py-2.5 pr-10',
            'focus:border-sky-300 focus:bg-white focus:outline-none focus:ring-2 focus:ring-sky-200',
            'dark:border-gray-700/50 dark:bg-slate-800/50 dark:focus:border-sky-600 dark:focus:bg-slate-800 dark:focus:ring-sky-800',
            'transition-all duration-200',
            error && 'border-red-300 focus:border-red-300 focus:ring-red-200',
            className
          )}
          ref={ref}
          {...props}
        >
          {options.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
        <ChevronDown className="absolute right-3 top-1/2 h-5 w-5 -translate-y-1/2 text-gray-400 pointer-events-none" />
      </div>
    )
  }
)

Select.displayName = 'Select'

export { Select }

