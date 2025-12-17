'use client'

import { useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { Edit2, Trash2, Eye, Clock } from 'lucide-react'
import { Note } from '@prisma/client'
import { deleteNote } from '@/lib/actions/notes'
import { formatRelativeDate, NOTE_TYPE_OPTIONS } from '@/lib/utils'
import { Card, ConfirmModal } from '@/components/ui'
import { toast } from '@/components/ui/toast'

interface NoteListProps {
  notes: Note[]
}

export function NoteList({ notes }: NoteListProps) {
  const router = useRouter()
  const [deleteId, setDeleteId] = useState<string | null>(null)
  const [isDeleting, setIsDeleting] = useState(false)

  const handleDelete = async () => {
    if (!deleteId) return

    setIsDeleting(true)
    try {
      await deleteNote(deleteId)
      toast.success('Đã xóa ghi chú')
      router.refresh()
    } catch (error) {
      toast.error('Không thể xóa ghi chú')
    } finally {
      setIsDeleting(false)
      setDeleteId(null)
    }
  }

  const getTypeLabel = (type: string) => {
    return NOTE_TYPE_OPTIONS.find((t) => t.value === type)?.label || type
  }

  if (notes.length === 0) {
    return (
      <Card className="p-12 text-center">
        <p className="text-gray-500 dark:text-gray-400">
          Chưa có ghi chú nào. Hãy tạo ghi chú đầu tiên!
        </p>
        <Link
          href="/admin/notes/new"
          className="inline-block mt-4 text-sakura-500 hover:text-sakura-600"
        >
          Tạo ghi chú →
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
                <th>Loại</th>
                <th>Trạng thái</th>
                <th>Cập nhật</th>
                <th className="w-24">Hành động</th>
              </tr>
            </thead>
            <tbody>
              {notes.map((note) => (
                <tr key={note.id}>
                  <td>
                    <div>
                      <Link
                        href={`/admin/notes/${note.id}`}
                        className="font-medium hover:text-mint-500 transition-colors"
                      >
                        {note.title}
                      </Link>
                      <p className="text-xs text-gray-500 truncate max-w-xs">
                        {note.summary}
                      </p>
                    </div>
                  </td>
                  <td>
                    <span className={`text-xs px-2 py-1 rounded-full ${
                      note.type === 'trivia'
                        ? 'bg-blue-100 text-blue-700 dark:bg-blue-900/40 dark:text-blue-300'
                        : note.type === 'author-note'
                        ? 'bg-purple-100 text-purple-700 dark:bg-purple-900/40 dark:text-purple-300'
                        : 'bg-mint-100 text-mint-700 dark:bg-mint-900/40 dark:text-mint-300'
                    }`}>
                      {getTypeLabel(note.type)}
                    </span>
                  </td>
                  <td>
                    <span
                      className={`text-xs px-2 py-1 rounded-full ${
                        note.status === 'published'
                          ? 'bg-green-100 text-green-700 dark:bg-green-900/40 dark:text-green-300'
                          : 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/40 dark:text-yellow-300'
                      }`}
                    >
                      {note.status === 'published' ? 'Đã đăng' : 'Nháp'}
                    </span>
                  </td>
                  <td>
                    <span className="text-sm text-gray-500 flex items-center gap-1">
                      <Clock className="h-3 w-3" />
                      {formatRelativeDate(note.updatedAt)}
                    </span>
                  </td>
                  <td>
                    <div className="flex items-center gap-1">
                      <Link
                        href={`/notes/${note.slug}`}
                        className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
                        title="Xem"
                        target="_blank"
                      >
                        <Eye className="h-4 w-4 text-gray-500" />
                      </Link>
                      <Link
                        href={`/admin/notes/${note.id}`}
                        className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
                        title="Sửa"
                      >
                        <Edit2 className="h-4 w-4 text-gray-500" />
                      </Link>
                      <button
                        onClick={() => setDeleteId(note.id)}
                        className="p-2 rounded-lg hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors"
                        title="Xóa"
                      >
                        <Trash2 className="h-4 w-4 text-red-500" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>

      <ConfirmModal
        isOpen={!!deleteId}
        onClose={() => setDeleteId(null)}
        onConfirm={handleDelete}
        title="Xóa ghi chú"
        message="Bạn có chắc muốn xóa ghi chú này? Hành động này không thể hoàn tác."
        confirmText="Xóa"
        isLoading={isDeleting}
      />
    </>
  )
}

