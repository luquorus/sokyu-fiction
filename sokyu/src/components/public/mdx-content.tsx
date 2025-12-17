'use client'

import { useMemo } from 'react'

interface MdxContentProps {
  content: string
}

export function MdxContent({ content }: MdxContentProps) {
  const html = useMemo(() => {
    // Process MDX/Markdown to HTML
    let processed: string = content
      // Code blocks (must be first to avoid conflicts)
      .replace(/```(\w+)?\n([\s\S]*?)```/g, (_: string, lang: string, code: string): string => {
        return `<pre class="bg-slate-800 dark:bg-slate-900 rounded-xl p-4 overflow-x-auto my-4"><code class="text-sm text-gray-100">${escapeHtml(code.trim())}</code></pre>`
      })
      // Headers
      .replace(/^### (.*$)/gim, '<h3 class="text-xl font-display font-medium mt-8 mb-4 text-gray-800 dark:text-gray-100">$1</h3>')
      .replace(/^## (.*$)/gim, '<h2 class="text-2xl font-display font-medium mt-10 mb-4 text-gray-800 dark:text-gray-100">$1</h2>')
      .replace(/^# (.*$)/gim, '<h1 class="text-3xl font-display font-medium mt-10 mb-6 text-gray-800 dark:text-gray-100">$1</h1>')
      // Bold & Italic
      .replace(/\*\*\*(.+?)\*\*\*/g, '<strong><em>$1</em></strong>')
      .replace(/\*\*(.+?)\*\*/g, '<strong class="font-semibold">$1</strong>')
      .replace(/\*(.+?)\*/g, '<em class="italic">$1</em>')
      .replace(/_(.+?)_/g, '<em class="italic">$1</em>')
      // Strikethrough
      .replace(/~~(.+?)~~/g, '<del class="line-through">$1</del>')
      // Links
      .replace(/\[(.+?)\]\((.+?)\)/g, '<a href="$2" class="text-sky-600 dark:text-sky-400 hover:text-sakura-500 transition-colors underline underline-offset-2">$1</a>')
      // Images
      .replace(/!\[(.*?)\]\((.+?)\)/g, '<figure class="my-6"><img src="$2" alt="$1" class="rounded-xl w-full" /><figcaption class="text-center text-sm text-gray-500 mt-2">$1</figcaption></figure>')
      // Blockquotes
      .replace(/^>\s+(.+$)/gim, '<blockquote class="border-l-4 border-sakura-300 dark:border-sakura-600 bg-sakura-50/50 dark:bg-sakura-900/20 pl-4 py-3 my-6 italic text-gray-700 dark:text-gray-300">$1</blockquote>')
      // Horizontal rules
      .replace(/^---+$/gm, '<hr class="my-8 border-0 h-px bg-gradient-to-r from-transparent via-sakura-300 to-transparent dark:via-sakura-700" />')
      // Callouts
      .replace(/:::callout\n([\s\S]*?)\n:::/g, '<aside class="my-6 rounded-xl border-l-4 border-sakura-400 bg-sakura-50/50 dark:bg-sakura-900/20 p-4 text-gray-700 dark:text-gray-300">$1</aside>')
    
    // Tables (basic support) - separate to avoid circular reference
    let hasHeader = true
    processed = processed.replace(/\|(.+)\|/g, (match: string): string => {
      const cells = match.split('|').filter(Boolean).map(c => c.trim())
      if (cells.every(c => /^[-:]+$/.test(c))) {
        hasHeader = false
        return '' // Skip separator row
      }
      const cellTag = hasHeader ? 'th' : 'td'
      const cellClass = hasHeader 
        ? 'border-b border-gray-200 dark:border-gray-700 px-4 py-2 font-medium text-left' 
        : 'border-b border-gray-100 dark:border-gray-800 px-4 py-2'
      return `<tr>${cells.map((c: string): string => `<${cellTag} class="${cellClass}">${c}</${cellTag}>`).join('')}</tr>`
    })
    
    processed = processed
      // Inline code
      .replace(/`(.+?)`/g, '<code class="bg-sky-100 dark:bg-slate-700 px-1.5 py-0.5 rounded text-sm font-mono">$1</code>')
      // Unordered lists
      .replace(/^[-*]\s+(.+$)/gim, '<li class="ml-6 mb-1">$1</li>')
      // Ordered lists  
      .replace(/^\d+\.\s+(.+$)/gim, '<li class="ml-6 mb-1 list-decimal">$1</li>')
      // Paragraphs
      .split('\n\n')
      .map(block => {
        if (block.startsWith('<') || !block.trim()) return block
        return `<p class="my-4 leading-relaxed">${block.replace(/\n/g, '<br />')}</p>`
      })
      .join('\n')

    return processed
  }, [content])

  return (
    <div 
      className="reader-content"
      dangerouslySetInnerHTML={{ __html: html }}
    />
  )
}

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;')
}

