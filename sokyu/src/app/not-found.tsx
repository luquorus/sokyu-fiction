import Link from 'next/link'
import { Home, BookOpen, ArrowLeft } from 'lucide-react'
import { Button } from '@/components/ui'

export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-spring dark:bg-spring-dark p-4">
      <div className="text-center">
        <div className="text-9xl font-display font-bold text-sakura-200 dark:text-sakura-900/50 mb-4">
          404
        </div>
        <h1 className="text-2xl md:text-3xl font-display font-medium mb-4">
          Trang không tồn tại
        </h1>
        <p className="text-gray-600 dark:text-gray-400 mb-8 max-w-md mx-auto">
          Có vẻ như bạn đã lạc vào một con đường không có hoa anh đào. 
          Đừng lo, hãy quay lại và tiếp tục hành trình của bạn.
        </p>
        <div className="flex flex-wrap justify-center gap-4">
          <Link href="/">
            <Button variant="sakura">
              <Home className="h-4 w-4" />
              Về trang chủ
            </Button>
          </Link>
          <Link href="/stories">
            <Button variant="secondary">
              <BookOpen className="h-4 w-4" />
              Đọc truyện
            </Button>
          </Link>
        </div>
      </div>
    </div>
  )
}

