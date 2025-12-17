'use client'

import { useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { Edit2, Trash2, Eye, Clock } from 'lucide-react'
import { Character } from '@prisma/client'
import { deleteCharacter } from '@/lib/actions/characters'
import { formatRelativeDate, parseTags, ROLE_OPTIONS } from '@/lib/utils'
import { Card, ConfirmModal } from '@/components/ui'
import { toast } from '@/components/ui/toast'

interface CharacterListProps {
  characters: Character[]
}

export function CharacterList({ characters }: CharacterListProps) {
  const router = useRouter()
  const [deleteId, setDeleteId] = useState<string | null>(null)
  const [isDeleting, setIsDeleting] = useState(false)

  const handleDelete = async () => {
    if (!deleteId) return

    setIsDeleting(true)
    try {
      await deleteCharacter(deleteId)
      toast.success('Đã xóa nhân vật')
      router.refresh()
    } catch (error) {
      toast.error('Không thể xóa nhân vật')
    } finally {
      setIsDeleting(false)
      setDeleteId(null)
    }
  }

  const getRoleLabel = (role: string | null) => {
    if (!role) return null
    return ROLE_OPTIONS.find((r) => r.value === role)?.label || role
  }

  if (characters.length === 0) {
    return (
      <Card className="p-12 text-center">
        <p className="text-gray-500 dark:text-gray-400">
          Chưa có nhân vật nào. Hãy tạo nhân vật đầu tiên!
        </p>
        <Link
          href="/admin/characters/new"
          className="inline-block mt-4 text-sakura-500 hover:text-sakura-600"
        >
          Tạo nhân vật →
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
                <th>Tên</th>
                <th>Vai trò</th>
                <th>Phe phái</th>
                <th>Trạng thái</th>
                <th>Cập nhật</th>
                <th className="w-24">Hành động</th>
              </tr>
            </thead>
            <tbody>
              {characters.map((character) => {
                const tags = parseTags(character.tags)
                return (
                  <tr key={character.id}>
                    <td>
                      <div>
                        <Link
                          href={`/admin/characters/${character.id}`}
                          className="font-medium hover:text-sakura-500 transition-colors"
                        >
                          {character.name}
                        </Link>
                        <p className="text-xs text-gray-500 truncate max-w-xs">
                          {character.summary}
                        </p>
                      </div>
                    </td>
                    <td>
                      {character.role ? (
                        <span className="text-sm">{getRoleLabel(character.role)}</span>
                      ) : (
                        <span className="text-gray-400">—</span>
                      )}
                    </td>
                    <td>
                      {character.faction ? (
                        <span className="text-sm">{character.faction}</span>
                      ) : (
                        <span className="text-gray-400">—</span>
                      )}
                    </td>
                    <td>
                      <span
                        className={`text-xs px-2 py-1 rounded-full ${
                          character.status === 'published'
                            ? 'bg-green-100 text-green-700 dark:bg-green-900/40 dark:text-green-300'
                            : 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/40 dark:text-yellow-300'
                        }`}
                      >
                        {character.status === 'published' ? 'Đã đăng' : 'Nháp'}
                      </span>
                    </td>
                    <td>
                      <span className="text-sm text-gray-500 flex items-center gap-1">
                        <Clock className="h-3 w-3" />
                        {formatRelativeDate(character.updatedAt)}
                      </span>
                    </td>
                    <td>
                      <div className="flex items-center gap-1">
                        <Link
                          href={`/characters/${character.slug}`}
                          className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
                          title="Xem"
                          target="_blank"
                        >
                          <Eye className="h-4 w-4 text-gray-500" />
                        </Link>
                        <Link
                          href={`/admin/characters/${character.id}`}
                          className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
                          title="Sửa"
                        >
                          <Edit2 className="h-4 w-4 text-gray-500" />
                        </Link>
                        <button
                          onClick={() => setDeleteId(character.id)}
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
        title="Xóa nhân vật"
        message="Bạn có chắc muốn xóa nhân vật này? Hành động này không thể hoàn tác."
        confirmText="Xóa"
        isLoading={isDeleting}
      />
    </>
  )
}

