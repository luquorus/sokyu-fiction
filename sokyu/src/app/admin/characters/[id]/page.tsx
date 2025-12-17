import { notFound } from 'next/navigation'
import { getCharacter } from '@/lib/actions/characters'
import { CharacterForm } from '../character-form'

interface PageProps {
  params: { id: string }
}

export default async function EditCharacterPage({ params }: PageProps) {
  const character = await getCharacter(params.id)

  if (!character) {
    notFound()
  }

  return (
    <div className="animate-fade-in">
      <div className="mb-6">
        <h1 className="text-3xl font-display font-medium text-gradient">
          Sửa nhân vật
        </h1>
        <p className="text-gray-600 dark:text-gray-400 mt-1">
          Chỉnh sửa "{character.name}"
        </p>
      </div>
      <CharacterForm character={character} />
    </div>
  )
}

