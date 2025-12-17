import { notFound } from 'next/navigation'
import { getChapter } from '@/lib/actions/chapters'
import { ChapterForm } from '../chapter-form'

interface PageProps {
  params: { id: string }
}

export default async function EditChapterPage({ params }: PageProps) {
  const chapter = await getChapter(params.id)

  if (!chapter) {
    notFound()
  }

  return (
    <div className="animate-fade-in">
      <div className="mb-6">
        <h1 className="text-3xl font-display font-medium text-gradient">
          Sửa chapter
        </h1>
        <p className="text-gray-600 dark:text-gray-400 mt-1">
          Chỉnh sửa "{chapter.title}"
        </p>
      </div>
      <ChapterForm chapter={chapter} />
    </div>
  )
}

