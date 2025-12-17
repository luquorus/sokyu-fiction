import Link from 'next/link'
import Image from 'next/image'
import { Users, Search } from 'lucide-react'
import { prisma } from '@/lib/prisma'
import { Card, Input } from '@/components/ui'
import { parseTags, ROLE_OPTIONS } from '@/lib/utils'

interface PageProps {
  searchParams: { search?: string; faction?: string; role?: string }
}

async function getCharacters(search?: string, faction?: string, role?: string) {
  const where: Record<string, unknown> = { status: 'published' }
  
  if (search) {
    where.OR = [
      { name: { contains: search } },
      { summary: { contains: search } },
    ]
  }
  
  if (faction) where.faction = faction
  if (role) where.role = role

  const [characters, factions, roles] = await Promise.all([
    prisma.character.findMany({
      where,
      orderBy: { name: 'asc' },
    }),
    prisma.character.findMany({
      where: { status: 'published', faction: { not: null } },
      select: { faction: true },
      distinct: ['faction'],
    }),
    prisma.character.findMany({
      where: { status: 'published', role: { not: null } },
      select: { role: true },
      distinct: ['role'],
    }),
  ])

  return {
    characters,
    factions: factions.map((c) => c.faction).filter(Boolean) as string[],
    roles: roles.map((c) => c.role).filter(Boolean) as string[],
  }
}

export const metadata = {
  title: 'Nhân vật',
  description: 'Khám phá các nhân vật trong câu chuyện',
}

export default async function CharactersPage({ searchParams }: PageProps) {
  const { characters, factions, roles } = await getCharacters(
    searchParams.search,
    searchParams.faction,
    searchParams.role
  )

  const getRoleLabel = (role: string) => {
    return ROLE_OPTIONS.find((r) => r.value === role)?.label || role
  }

  return (
    <div className="min-h-screen py-12">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="max-w-2xl mb-12 animate-fade-in">
          <h1 className="text-3xl md:text-4xl font-display font-medium mb-4">
            <span className="text-gradient">Nhân vật</span>
          </h1>
          <p className="text-gray-600 dark:text-gray-400">
            Những tâm hồn sống trong các câu chuyện. 
            Mỗi nhân vật mang một câu chuyện riêng, một số phận riêng.
          </p>
        </div>

        {/* Filters */}
        <Card className="p-4 mb-8">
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
            {factions.length > 0 && (
              <select
                name="faction"
                defaultValue={searchParams.faction || ''}
                className="input sm:w-40"
              >
                <option value="">Tất cả phe</option>
                {factions.map((f) => (
                  <option key={f} value={f}>{f}</option>
                ))}
              </select>
            )}
            {roles.length > 0 && (
              <select
                name="role"
                defaultValue={searchParams.role || ''}
                className="input sm:w-40"
              >
                <option value="">Tất cả vai</option>
                {roles.map((r) => (
                  <option key={r} value={r}>{getRoleLabel(r)}</option>
                ))}
              </select>
            )}
            <button type="submit" className="btn-secondary">
              Tìm kiếm
            </button>
          </form>
        </Card>

        {/* Characters Grid */}
        {characters.length > 0 ? (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
            {characters.map((character, index) => {
              const tags = parseTags(character.tags)
              return (
                <Link
                  key={character.id}
                  href={`/characters/${character.slug}`}
                  className="group animate-slide-up"
                  style={{ animationDelay: `${index * 50}ms` }}
                >
                  <Card className="h-full text-center hover:shadow-lg transition-all duration-300 group-hover:-translate-y-1">
                    <div className="relative w-24 h-24 mx-auto mb-4 rounded-full overflow-hidden bg-gradient-to-br from-sakura-200 to-sky-200 ring-4 ring-white/50 dark:ring-slate-700/50 group-hover:ring-sakura-300 transition-all">
                      {character.coverImage ? (
                        <Image
                          src={character.coverImage}
                          alt={character.name}
                          fill
                          className="object-cover"
                        />
                      ) : (
                        <Users className="h-12 w-12 absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-white/50" />
                      )}
                    </div>
                    <h3 className="font-semibold text-lg group-hover:text-sakura-500 transition-colors">
                      {character.name}
                    </h3>
                    {character.role && (
                      <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
                        {getRoleLabel(character.role)}
                      </p>
                    )}
                    {character.faction && (
                      <span className="inline-block mt-2 text-xs px-2 py-0.5 rounded-full bg-sky-100 text-sky-700 dark:bg-sky-900/40 dark:text-sky-300">
                        {character.faction}
                      </span>
                    )}
                    <p className="text-sm text-gray-500 dark:text-gray-400 mt-3 line-clamp-2">
                      {character.summary}
                    </p>
                    {tags.length > 0 && (
                      <div className="flex flex-wrap justify-center gap-1 mt-3">
                        {tags.slice(0, 2).map((tag) => (
                          <span key={tag} className="tag text-xs">
                            {tag}
                          </span>
                        ))}
                      </div>
                    )}
                  </Card>
                </Link>
              )
            })}
          </div>
        ) : (
          <Card className="text-center py-16">
            <Users className="h-12 w-12 mx-auto text-gray-300 mb-4" />
            <h3 className="text-lg font-medium text-gray-600 mb-2">
              Không tìm thấy nhân vật nào
            </h3>
            <p className="text-gray-500">
              {searchParams.search
                ? 'Thử tìm kiếm với từ khóa khác'
                : 'Chưa có nhân vật nào được xuất bản'}
            </p>
          </Card>
        )}
      </div>
    </div>
  )
}

