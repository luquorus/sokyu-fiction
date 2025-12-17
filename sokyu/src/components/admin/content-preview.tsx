'use client'

import { useMemo } from 'react'

interface ContentPreviewProps {
  content: string
}

export function ContentPreview({ content }: ContentPreviewProps) {
  const html = useMemo(() => {
    // Simple markdown to HTML conversion for preview
    let processed = content
      // Headers
      .replace(/^### (.*$)/gim, '<h3 class="text-lg font-semibold mt-4 mb-2">$1</h3>')
      .replace(/^## (.*$)/gim, '<h2 class="text-xl font-semibold mt-6 mb-3">$1</h2>')
      .replace(/^# (.*$)/gim, '<h1 class="text-2xl font-bold mt-6 mb-4">$1</h1>')
      // Bold & Italic
      .replace(/\*\*\*(.+?)\*\*\*/g, '<strong><em>$1</em></strong>')
      .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
      .replace(/\*(.+?)\*/g, '<em>$1</em>')
      .replace(/_(.+?)_/g, '<em>$1</em>')
      // Strikethrough
      .replace(/~~(.+?)~~/g, '<del>$1</del>')
      // Links
      .replace(/\[(.+?)\]\((.+?)\)/g, '<a href="$2" class="text-sky-500 hover:underline">$1</a>')
      // Images
      .replace(/!\[(.+?)\]\((.+?)\)/g, '<img src="$2" alt="$1" class="rounded-lg my-4 max-w-full" />')
      // Blockquotes
      .replace(/^>\s+(.+$)/gim, '<blockquote class="border-l-4 border-sakura-300 bg-sakura-50/50 dark:bg-sakura-900/20 pl-4 py-2 my-4 italic">$1</blockquote>')
      // Horizontal rules
      .replace(/^---+$/gm, '<hr class="my-6 border-gray-200 dark:border-gray-700" />')
      // Unordered lists
      .replace(/^[-*]\s+(.+$)/gim, '<li class="ml-4">$1</li>')
      // Ordered lists
      .replace(/^\d+\.\s+(.+$)/gim, '<li class="ml-4 list-decimal">$1</li>')
      // Inline code
      .replace(/`(.+?)`/g, '<code class="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm">$1</code>')
      // Callouts
      .replace(/:::callout\n([\s\S]*?)\n:::/g, '<div class="my-4 rounded-xl border-l-4 border-sakura-400 bg-sakura-50/50 dark:bg-sakura-900/20 p-4">$1</div>')
      // Paragraphs (must be last)
      .replace(/\n\n/g, '</p><p class="my-4">')

    // Wrap in paragraph
    if (!processed.startsWith('<')) {
      processed = '<p class="my-4">' + processed + '</p>'
    }

    return processed
  }, [content])

  if (!content) {
    return (
      <div className="text-gray-400 text-center py-8">
        Nội dung preview sẽ hiển thị ở đây...
      </div>
    )
  }

  return (
    <div
      className="prose-sakura max-h-[600px] overflow-y-auto custom-scrollbar"
      dangerouslySetInnerHTML={{ __html: html }}
    />
  )
}

