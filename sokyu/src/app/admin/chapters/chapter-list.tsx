'use client'

import { useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { Edit2, Trash2, Eye, MoreVertical, Clock } from 'lucide-react'
import { Chapter } from '@prisma/client'
import { deleteChapter } from '@/lib/actions/chapters'
import { formatRelativeDate, parseTags } from '@/lib/utils'
import { Card, ConfirmModal } from '@/components/ui'
import { toast } from '@/components/ui/toast'

interface ChapterListProps {
  chapters: Chapter[]
}

export function ChapterList({ chapters }: ChapterListProps) {
  const router = useRouter()
  const [deleteId, setDeleteId] = useState<string | null>(null)
  const [isDeleting, setIsDeleting] = useState(false)

  const handleDelete = async () => {
    if (!deleteId) return

    setIsDeleting(true)
    try {
      await deleteChapter(deleteId)
      toast.success('Đã xóa chapter')
      router.refresh()
    } catch (error) {
      toast.error('Không thể xóa chapter')
    } finally {
      setIsDeleting(false)
      setDeleteId(null)
    }
  }

  if (chapters.length === 0) {
    return (
      <Card className="p-12 text-center">
        <p className="text-gray-500 dark:text-gray-400">
          Chưa có chapter nào. Hãy tạo chapter đầu tiên!
        </p>
        <Link
          href="/admin/chapters/new"
          className="inline-block mt-4 text-sakura-500 hover:text-sakura-600"
        >
          Tạo chapter →
        </Link>
      </Card>
    )
  }

  return (
    <>
      <Card className="overflow-hidden">
        <div className="overflow-x-auto">
          <table className="data-table">
            <thead>
              <tr>
                <th>Tiêu đề</th>
                <th>Series</th>
                <th>Trạng thái</th>
                <th>Tags</th>
                <th>Cập nhật</th>
                <th className="w-24">Hành động</th>
              </tr>
            </thead>
            <tbody>
              {chapters.map((chapter) => {
                const tags = parseTags(chapter.tags)
                return (
                  <tr key={chapter.id}>
                    <td>
                      <div>
                        <Link
                          href={`/admin/chapters/${chapter.id}`}
                          className="font-medium hover:text-sky-500 transition-colors"
                        >
                          {chapter.title}
                        </Link>
                        {chapter.chapterNumber && (
                          <span className="text-xs text-gray-500 ml-2">
                            Ch.{chapter.chapterNumber}
                          </span>
                        )}
                        <p className="text-xs text-gray-500 truncate max-w-xs">
                          {chapter.summary}
                        </p>
                      </div>
                    </td>
                    <td>
                      {chapter.series ? (
                        <span className="text-sm">{chapter.series}</span>
                      ) : (
                        <span className="text-gray-400">—</span>
                      )}
                    </td>
                    <td>
                      <span
                        className={`text-xs px-2 py-1 rounded-full ${
                          chapter.status === 'published'
                            ? 'bg-green-100 text-green-700 dark:bg-green-900/40 dark:text-green-300'
                            : 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/40 dark:text-yellow-300'
                        }`}
                      >
                        {chapter.status === 'published' ? 'Đã đăng' : 'Nháp'}
                      </span>
                    </td>
                    <td>
                      <div className="flex flex-wrap gap-1">
                        {tags.slice(0, 3).map((tag) => (
                          <span
                            key={tag}
                            className="text-xs px-2 py-0.5 rounded-full bg-sky-100 text-sky-700 dark:bg-sky-900/40 dark:text-sky-300"
                          >
                            {tag}
                          </span>
                        ))}
                        {tags.length > 3 && (
                          <span className="text-xs text-gray-500">
                            +{tags.length - 3}
                          </span>
                        )}
                      </div>
                    </td>
                    <td>
                      <span className="text-sm text-gray-500 flex items-center gap-1">
                        <Clock className="h-3 w-3" />
                        {formatRelativeDate(chapter.updatedAt)}
                      </span>
                    </td>
                    <td>
                      <div className="flex items-center gap-1">
                        <Link
                          href={`/stories/${chapter.slug}`}
                          className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
                          title="Xem"
                          target="_blank"
                        >
                          <Eye className="h-4 w-4 text-gray-500" />
                        </Link>
                        <Link
                          href={`/admin/chapters/${chapter.id}`}
                          className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
                          title="Sửa"
                        >
                          <Edit2 className="h-4 w-4 text-gray-500" />
                        </Link>
                        <button
                          onClick={() => setDeleteId(chapter.id)}
                          className="p-2 rounded-lg hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors"
                          title="Xóa"
                        >
                          <Trash2 className="h-4 w-4 text-red-500" />
                        </button>
                      </div>
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
      </Card>

      <ConfirmModal
        isOpen={!!deleteId}
        onClose={() => setDeleteId(null)}
        onConfirm={handleDelete}
        title="Xóa chapter"
        message="Bạn có chắc muốn xóa chapter này? Hành động này không thể hoàn tác."
        confirmText="Xóa"
        isLoading={isDeleting}
      />
    </>
  )
}

