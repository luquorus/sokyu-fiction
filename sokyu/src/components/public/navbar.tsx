'use client'

import { useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Menu, X, Moon, Sun, Search, BookOpen } from 'lucide-react'
import { cn } from '@/lib/utils'

const navLinks = [
  { href: '/', label: 'Trang chủ' },
  { href: '/stories', label: 'Truyện' },
  { href: '/characters', label: 'Nhân vật' },
  { href: '/notes', label: 'Ghi chú' },
  { href: '/about', label: 'Giới thiệu' },
]

export function Navbar() {
  const pathname = usePathname()
  const [isOpen, setIsOpen] = useState(false)
  const [isDark, setIsDark] = useState(false)

  const toggleDark = () => {
    setIsDark(!isDark)
    document.documentElement.classList.toggle('dark')
  }

  return (
    <header className="sticky top-0 z-40 w-full">
      <nav className="glass border-b border-white/20 dark:border-white/10">
        <div className="container mx-auto px-4">
          <div className="flex h-16 items-center justify-between">
            {/* Logo */}
            <Link href="/" className="flex items-center gap-2 group">
              <BookOpen className="h-6 w-6 text-sakura-500 group-hover:text-sakura-600 transition-colors" />
              <span className="font-display text-xl font-medium text-gradient">
                Sokyu
              </span>
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center gap-1">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className={cn(
                    'px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200',
                    pathname === link.href
                      ? 'bg-white/50 dark:bg-slate-700/50 text-sakura-600 dark:text-sakura-400'
                      : 'text-gray-600 dark:text-gray-300 hover:bg-white/30 dark:hover:bg-slate-700/30'
                  )}
                >
                  {link.label}
                </Link>
              ))}
            </div>

            {/* Actions */}
            <div className="flex items-center gap-2">
              <button
                className="p-2 rounded-lg hover:bg-white/30 dark:hover:bg-slate-700/30 transition-colors"
                aria-label="Tìm kiếm"
              >
                <Search className="h-5 w-5 text-gray-600 dark:text-gray-300" />
              </button>
              <button
                onClick={toggleDark}
                className="p-2 rounded-lg hover:bg-white/30 dark:hover:bg-slate-700/30 transition-colors"
                aria-label={isDark ? 'Chế độ sáng' : 'Chế độ tối'}
              >
                {isDark ? (
                  <Sun className="h-5 w-5 text-yellow-500" />
                ) : (
                  <Moon className="h-5 w-5 text-slate-600" />
                )}
              </button>

              {/* Mobile menu button */}
              <button
                onClick={() => setIsOpen(!isOpen)}
                className="md:hidden p-2 rounded-lg hover:bg-white/30 dark:hover:bg-slate-700/30"
                aria-label="Menu"
              >
                {isOpen ? (
                  <X className="h-5 w-5" />
                ) : (
                  <Menu className="h-5 w-5" />
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <div className="md:hidden border-t border-white/20 dark:border-white/10">
            <div className="container mx-auto px-4 py-4 space-y-1">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  className={cn(
                    'block px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200',
                    pathname === link.href
                      ? 'bg-white/50 dark:bg-slate-700/50 text-sakura-600 dark:text-sakura-400'
                      : 'text-gray-600 dark:text-gray-300 hover:bg-white/30'
                  )}
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </div>
        )}
      </nav>
    </header>
  )
}

