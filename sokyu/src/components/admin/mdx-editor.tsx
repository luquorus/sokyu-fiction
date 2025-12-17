'use client'

import { useState, useCallback } from 'react'
import { CldUploadWidget } from 'next-cloudinary'
import {
  Bold,
  Italic,
  Heading1,
  Heading2,
  Heading3,
  Quote,
  List,
  ListOrdered,
  Link as LinkIcon,
  Minus,
  MessageSquare,
  Image,
  Upload,
} from 'lucide-react'
import { cn } from '@/lib/utils'

interface MdxEditorProps {
  value: string
  onChange: (value: string) => void
  placeholder?: string
}

export function MdxEditor({ value, onChange, placeholder }: MdxEditorProps) {
  const [selectionStart, setSelectionStart] = useState(0)
  const [selectionEnd, setSelectionEnd] = useState(0)

  const handleSelect = useCallback((e: React.SyntheticEvent<HTMLTextAreaElement>) => {
    const target = e.target as HTMLTextAreaElement
    setSelectionStart(target.selectionStart)
    setSelectionEnd(target.selectionEnd)
  }, [])

  const insertText = useCallback(
    (before: string, after: string = '') => {
      const textarea = document.getElementById('mdx-editor') as HTMLTextAreaElement
      if (!textarea) return

      const start = textarea.selectionStart
      const end = textarea.selectionEnd
      const selectedText = value.substring(start, end)

      const newValue =
        value.substring(0, start) +
        before +
        selectedText +
        after +
        value.substring(end)

      onChange(newValue)

      // Restore cursor position
      setTimeout(() => {
        textarea.focus()
        const newPosition = start + before.length + selectedText.length
        textarea.setSelectionRange(newPosition, newPosition)
      }, 0)
    },
    [value, onChange]
  )

  const wrapSelection = useCallback(
    (wrapper: string) => {
      const textarea = document.getElementById('mdx-editor') as HTMLTextAreaElement
      if (!textarea) return

      const start = textarea.selectionStart
      const end = textarea.selectionEnd
      const selectedText = value.substring(start, end)

      const newValue =
        value.substring(0, start) +
        wrapper +
        selectedText +
        wrapper +
        value.substring(end)

      onChange(newValue)

      setTimeout(() => {
        textarea.focus()
        textarea.setSelectionRange(start + wrapper.length, end + wrapper.length)
      }, 0)
    },
    [value, onChange]
  )

  const insertAtLineStart = useCallback(
    (prefix: string) => {
      const textarea = document.getElementById('mdx-editor') as HTMLTextAreaElement
      if (!textarea) return

      const start = textarea.selectionStart
      const lineStart = value.lastIndexOf('\n', start - 1) + 1

      const newValue =
        value.substring(0, lineStart) + prefix + value.substring(lineStart)

      onChange(newValue)

      setTimeout(() => {
        textarea.focus()
        textarea.setSelectionRange(start + prefix.length, start + prefix.length)
      }, 0)
    },
    [value, onChange]
  )

  const insertLink = useCallback(() => {
    const url = prompt('Nhập URL:')
    if (!url) return
    insertText('[', `](${url})`)
  }, [insertText])

  const insertImage = useCallback(() => {
    const url = prompt('Nhập URL ảnh:')
    if (!url) return
    insertText(`![Image](${url})`, '')
  }, [insertText])

  const insertCallout = useCallback(() => {
    insertText('\n:::callout\n', '\n:::\n')
  }, [insertText])

  const handleImageUpload = useCallback((result: any) => {
    if (result?.info?.secure_url) {
      insertText(`\n![Ảnh](${result.info.secure_url})\n`, '')
    }
  }, [insertText])

  const tools = [
    { icon: Heading1, action: () => insertAtLineStart('# '), title: 'Heading 1' },
    { icon: Heading2, action: () => insertAtLineStart('## '), title: 'Heading 2' },
    { icon: Heading3, action: () => insertAtLineStart('### '), title: 'Heading 3' },
    { type: 'divider' },
    { icon: Bold, action: () => wrapSelection('**'), title: 'Bold' },
    { icon: Italic, action: () => wrapSelection('*'), title: 'Italic' },
    { type: 'divider' },
    { icon: Quote, action: () => insertAtLineStart('> '), title: 'Quote' },
    { icon: List, action: () => insertAtLineStart('- '), title: 'Bullet List' },
    { icon: ListOrdered, action: () => insertAtLineStart('1. '), title: 'Numbered List' },
    { type: 'divider' },
    { icon: LinkIcon, action: insertLink, title: 'Link' },
    { icon: Image, action: insertImage, title: 'Image (URL)' },
    { type: 'upload' }, // Special type for Cloudinary upload
    { icon: Minus, action: () => insertText('\n---\n', ''), title: 'Divider' },
    { icon: MessageSquare, action: insertCallout, title: 'Callout' },
  ]

  return (
    <div className="border border-gray-200/50 dark:border-gray-700/50 rounded-xl overflow-hidden">
      {/* Toolbar */}
      <div className="flex flex-wrap items-center gap-1 p-2 bg-gray-50/50 dark:bg-slate-800/50 border-b border-gray-200/50 dark:border-gray-700/50">
        {tools.map((tool, index) => {
          if (tool.type === 'divider') {
            return (
              <div
                key={index}
                className="w-px h-6 bg-gray-300 dark:bg-gray-600 mx-1"
              />
            )
          }
          if (tool.type === 'upload') {
            return (
              <CldUploadWidget
                key={index}
                uploadPreset={process.env.NEXT_PUBLIC_CLOUDINARY_UPLOAD_PRESET}
                options={{
                  folder: 'sokyu/content',
                  maxFiles: 1,
                  resourceType: 'image',
                  clientAllowedFormats: ['jpg', 'jpeg', 'png', 'webp', 'gif'],
                  maxFileSize: 10000000,
                }}
                onSuccess={handleImageUpload}
              >
                {({ open }) => (
                  <button
                    type="button"
                    onClick={() => open()}
                    className="p-2 rounded-lg hover:bg-gray-200/50 dark:hover:bg-slate-700/50 transition-colors"
                    title="Upload ảnh"
                  >
                    <Upload className="h-4 w-4 text-gray-600 dark:text-gray-400" />
                  </button>
                )}
              </CldUploadWidget>
            )
          }
          const Icon = tool.icon!
          return (
            <button
              key={index}
              type="button"
              onClick={tool.action}
              className="p-2 rounded-lg hover:bg-gray-200/50 dark:hover:bg-slate-700/50 transition-colors"
              title={tool.title}
            >
              <Icon className="h-4 w-4 text-gray-600 dark:text-gray-400" />
            </button>
          )
        })}
      </div>

      {/* Editor */}
      <textarea
        id="mdx-editor"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        onSelect={handleSelect}
        placeholder={placeholder}
        className={cn(
          'w-full min-h-[400px] p-4 resize-y',
          'bg-white/50 dark:bg-slate-800/50',
          'font-mono text-sm leading-relaxed',
          'placeholder:text-gray-400 dark:placeholder:text-gray-500',
          'focus:outline-none focus:ring-0',
          'transition-colors'
        )}
      />
    </div>
  )
}

