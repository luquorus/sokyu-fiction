import Link from 'next/link'
import { Plus, Search, Filter } from 'lucide-react'
import { getCharacters } from '@/lib/actions/characters'
import { CharacterList } from './character-list'
import { Button, Input, Select, Card } from '@/components/ui'

interface PageProps {
  searchParams: { status?: string; search?: string; faction?: string }
}

export default async function CharactersPage({ searchParams }: PageProps) {
  const { characters, total } = await getCharacters({
    status: searchParams.status,
    search: searchParams.search,
    faction: searchParams.faction,
  })

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-display font-medium text-gradient">
            Characters
          </h1>
          <p className="text-gray-600 dark:text-gray-400 mt-1">
            Quản lý {total} nhân vật
          </p>
        </div>
        <Link href="/admin/characters/new">
          <Button variant="sakura">
            <Plus className="h-4 w-4" />
            Thêm nhân vật
          </Button>
        </Link>
      </div>

      <Card className="p-4">
        <form className="flex flex-col sm:flex-row gap-4">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
            <Input
              name="search"
              placeholder="Tìm kiếm nhân vật..."
              defaultValue={searchParams.search}
              className="pl-10"
            />
          </div>
          <Select
            name="status"
            defaultValue={searchParams.status || 'all'}
            options={[
              { value: 'all', label: 'Tất cả trạng thái' },
              { value: 'published', label: 'Đã xuất bản' },
              { value: 'draft', label: 'Bản nháp' },
            ]}
            className="sm:w-48"
          />
          <Button type="submit" variant="secondary">
            <Filter className="h-4 w-4" />
            Lọc
          </Button>
        </form>
      </Card>

      <CharacterList characters={characters} />
    </div>
  )
}

