import { notFound } from 'next/navigation'
import { getNote } from '@/lib/actions/notes'
import { NoteForm } from '../note-form'

interface PageProps {
  params: { id: string }
}

export default async function EditNotePage({ params }: PageProps) {
  const note = await getNote(params.id)

  if (!note) {
    notFound()
  }

  return (
    <div className="animate-fade-in">
      <div className="mb-6">
        <h1 className="text-3xl font-display font-medium text-gradient">
          Sửa ghi chú
        </h1>
        <p className="text-gray-600 dark:text-gray-400 mt-1">
          Chỉnh sửa "{note.title}"
        </p>
      </div>
      <NoteForm note={note} />
    </div>
  )
}

