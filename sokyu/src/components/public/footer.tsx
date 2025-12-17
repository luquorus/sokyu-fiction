'use client'

import Link from 'next/link'
import { BookOpen, Heart } from 'lucide-react'

export function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="mt-auto border-t border-white/20 dark:border-white/10 bg-white/30 dark:bg-slate-900/30 backdrop-blur-sm">
      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Brand */}
          <div>
            <Link href="/" className="flex items-center gap-2 mb-4">
              <BookOpen className="h-6 w-6 text-sakura-500" />
              <span className="font-display text-xl font-medium text-gradient">
                Sokyu
              </span>
            </Link>
            <p className="text-sm text-gray-600 dark:text-gray-400">
              Nơi những câu chuyện được kể dưới tán hoa anh đào. 
              Mỗi cánh hoa là một kỷ niệm, mỗi trang sách là một hành trình.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold text-gray-800 dark:text-gray-200 mb-4">
              Liên kết nhanh
            </h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/stories" className="text-gray-600 dark:text-gray-400 hover:text-sakura-500 transition-colors">
                  Đọc truyện
                </Link>
              </li>
              <li>
                <Link href="/characters" className="text-gray-600 dark:text-gray-400 hover:text-sakura-500 transition-colors">
                  Nhân vật
                </Link>
              </li>
              <li>
                <Link href="/notes" className="text-gray-600 dark:text-gray-400 hover:text-sakura-500 transition-colors">
                  Ghi chú tác giả
                </Link>
              </li>
              <li>
                <Link href="/about" className="text-gray-600 dark:text-gray-400 hover:text-sakura-500 transition-colors">
                  Giới thiệu
                </Link>
              </li>
            </ul>
          </div>

          {/* Info */}
          <div>
            <h4 className="font-semibold text-gray-800 dark:text-gray-200 mb-4">
              Thông tin
            </h4>
            <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">
              Đây là trang fiction blog cá nhân, nơi tác giả chia sẻ những câu chuyện của mình.
            </p>
            <p className="text-sm text-gray-600 dark:text-gray-400">
              Tất cả nội dung là sáng tác của tác giả.
            </p>
          </div>
        </div>

        <div className="mt-8 pt-6 border-t border-white/20 dark:border-white/10 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-sm text-gray-500 dark:text-gray-500">
            © {currentYear} Sokyu. Tất cả quyền được bảo lưu.
          </p>
          <p className="text-sm text-gray-500 dark:text-gray-500 flex items-center gap-1">
            Được tạo với <Heart className="h-4 w-4 text-sakura-500" /> và Next.js
          </p>
        </div>
      </div>
    </footer>
  )
}

