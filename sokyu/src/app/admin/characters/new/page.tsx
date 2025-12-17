import { CharacterForm } from '../character-form'

export default function NewCharacterPage() {
  return (
    <div className="animate-fade-in">
      <div className="mb-6">
        <h1 className="text-3xl font-display font-medium text-gradient">
          Tạo nhân vật mới
        </h1>
        <p className="text-gray-600 dark:text-gray-400 mt-1">
          Thêm một nhân vật mới vào câu chuyện
        </p>
      </div>
      <CharacterForm />
    </div>
  )
}

