'use client'

import { useState, KeyboardEvent } from 'react'
import { X } from 'lucide-react'
import { cn } from '@/lib/utils'

interface TagsInputProps {
  value: string[]
  onChange: (tags: string[]) => void
  placeholder?: string
  className?: string
}

export function TagsInput({ value, onChange, placeholder = 'Thêm tag...', className }: TagsInputProps) {
  const [input, setInput] = useState('')

  const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter' || e.key === ',') {
      e.preventDefault()
      const tag = input.trim().toLowerCase()
      if (tag && !value.includes(tag)) {
        onChange([...value, tag])
      }
      setInput('')
    } else if (e.key === 'Backspace' && !input && value.length > 0) {
      onChange(value.slice(0, -1))
    }
  }

  const removeTag = (tagToRemove: string) => {
    onChange(value.filter((tag) => tag !== tagToRemove))
  }

  return (
    <div
      className={cn(
        'flex flex-wrap gap-2 rounded-xl border border-gray-200/50 bg-white/50 px-3 py-2',
        'focus-within:border-sky-300 focus-within:bg-white focus-within:ring-2 focus-within:ring-sky-200',
        'dark:border-gray-700/50 dark:bg-slate-800/50 dark:focus-within:border-sky-600 dark:focus-within:bg-slate-800 dark:focus-within:ring-sky-800',
        'transition-all duration-200',
        className
      )}
    >
      {value.map((tag) => (
        <span
          key={tag}
          className="inline-flex items-center gap-1 rounded-full bg-sky-100 px-2.5 py-0.5 text-sm text-sky-700 dark:bg-sky-900/40 dark:text-sky-300"
        >
          {tag}
          <button
            type="button"
            onClick={() => removeTag(tag)}
            className="rounded-full p-0.5 hover:bg-sky-200 dark:hover:bg-sky-800"
          >
            <X className="h-3 w-3" />
          </button>
        </span>
      ))}
      <input
        type="text"
        value={input}
        onChange={(e) => setInput(e.target.value)}
        onKeyDown={handleKeyDown}
        placeholder={value.length === 0 ? placeholder : ''}
        className="flex-1 min-w-[100px] bg-transparent outline-none text-sm"
      />
    </div>
  )
}

