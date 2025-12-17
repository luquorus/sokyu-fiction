'use client'

import { useState, useEffect } from 'react'
import { Type, AlignLeft, Minus, Plus, Sun, Moon, Sparkles, FileText } from 'lucide-react'
import { cn } from '@/lib/utils'

type ReaderMode = 'paper' | 'glass'

export function ReaderControls() {
  const [fontSize, setFontSize] = useState(18)
  const [lineHeight, setLineHeight] = useState(1.8)
  const [mode, setMode] = useState<ReaderMode>('glass')
  const [isOpen, setIsOpen] = useState(false)

  // Load preferences from localStorage
  useEffect(() => {
    const saved = localStorage.getItem('reader-preferences')
    if (saved) {
      const prefs = JSON.parse(saved)
      setFontSize(prefs.fontSize || 18)
      setLineHeight(prefs.lineHeight || 1.8)
      setMode(prefs.mode || 'glass')
    }
  }, [])

  // Save preferences
  useEffect(() => {
    localStorage.setItem('reader-preferences', JSON.stringify({ fontSize, lineHeight, mode }))
    
    // Apply to reader content
    const content = document.querySelector('.reader-content') as HTMLElement
    if (content) {
      content.style.fontSize = `${fontSize}px`
      content.style.lineHeight = `${lineHeight}`
    }
  }, [fontSize, lineHeight, mode])

  return (
    <div className="mb-6">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-2 text-sm text-gray-500 hover:text-gray-700 dark:hover:text-gray-300 transition-colors"
      >
        <Type className="h-4 w-4" />
        Tùy chỉnh đọc
      </button>

      {isOpen && (
        <div className="mt-4 p-4 glass-panel animate-slide-up">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {/* Font Size */}
            <div>
              <label className="text-xs text-gray-500 mb-2 block">
                Cỡ chữ: {fontSize}px
              </label>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => setFontSize(Math.max(14, fontSize - 2))}
                  className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800"
                  aria-label="Giảm cỡ chữ"
                >
                  <Minus className="h-4 w-4" />
                </button>
                <div className="flex-1 h-1 bg-gray-200 dark:bg-gray-700 rounded-full">
                  <div
                    className="h-full bg-sakura-400 rounded-full transition-all"
                    style={{ width: `${((fontSize - 14) / 12) * 100}%` }}
                  />
                </div>
                <button
                  onClick={() => setFontSize(Math.min(26, fontSize + 2))}
                  className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800"
                  aria-label="Tăng cỡ chữ"
                >
                  <Plus className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Line Height */}
            <div>
              <label className="text-xs text-gray-500 mb-2 block">
                Khoảng cách dòng: {lineHeight}
              </label>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => setLineHeight(Math.max(1.4, lineHeight - 0.2))}
                  className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800"
                  aria-label="Giảm khoảng cách"
                >
                  <AlignLeft className="h-4 w-4" />
                </button>
                <div className="flex-1 h-1 bg-gray-200 dark:bg-gray-700 rounded-full">
                  <div
                    className="h-full bg-sakura-400 rounded-full transition-all"
                    style={{ width: `${((lineHeight - 1.4) / 0.8) * 100}%` }}
                  />
                </div>
                <button
                  onClick={() => setLineHeight(Math.min(2.2, lineHeight + 0.2))}
                  className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800"
                  aria-label="Tăng khoảng cách"
                >
                  <AlignLeft className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Mode */}
            <div>
              <label className="text-xs text-gray-500 mb-2 block">
                Chế độ hiển thị
              </label>
              <div className="flex gap-2">
                <button
                  onClick={() => setMode('glass')}
                  className={cn(
                    'flex-1 flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg text-sm transition-all',
                    mode === 'glass'
                      ? 'bg-sky-100 text-sky-700 dark:bg-sky-900/40 dark:text-sky-300'
                      : 'hover:bg-gray-100 dark:hover:bg-gray-800'
                  )}
                >
                  <Sparkles className="h-4 w-4" />
                  Glass
                </button>
                <button
                  onClick={() => setMode('paper')}
                  className={cn(
                    'flex-1 flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg text-sm transition-all',
                    mode === 'paper'
                      ? 'bg-amber-100 text-amber-700 dark:bg-amber-900/40 dark:text-amber-300'
                      : 'hover:bg-gray-100 dark:hover:bg-gray-800'
                  )}
                >
                  <FileText className="h-4 w-4" />
                  Paper
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

