import { ChapterForm } from '../chapter-form'

export default function NewChapterPage() {
  return (
    <div className="animate-fade-in">
      <div className="mb-6">
        <h1 className="text-3xl font-display font-medium text-gradient">
          Tạo chapter mới
        </h1>
        <p className="text-gray-600 dark:text-gray-400 mt-1">
          Viết một chapter mới cho câu chuyện của bạn
        </p>
      </div>
      <ChapterForm />
    </div>
  )
}

