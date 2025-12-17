import { NoteForm } from '../note-form'

export default function NewNotePage() {
  return (
    <div className="animate-fade-in">
      <div className="mb-6">
        <h1 className="text-3xl font-display font-medium text-gradient">
          Tạo ghi chú mới
        </h1>
        <p className="text-gray-600 dark:text-gray-400 mt-1">
          Thêm một ghi chú mới
        </p>
      </div>
      <NoteForm />
    </div>
  )
}

