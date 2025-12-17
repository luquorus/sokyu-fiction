import { BookOpen } from 'lucide-react'

export default function Loading() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-spring dark:bg-spring-dark">
      <div className="text-center">
        <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-sakura-100 dark:bg-sakura-900/30 mb-4 animate-pulse">
          <BookOpen className="h-8 w-8 text-sakura-500" />
        </div>
        <p className="text-gray-500 dark:text-gray-400 animate-pulse">
          Đang tải...
        </p>
      </div>
    </div>
  )
}

