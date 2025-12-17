import Link from 'next/link'
import { FileText, Search, Lightbulb, User, Scroll } from 'lucide-react'
import { prisma } from '@/lib/prisma'
import { Card, Input } from '@/components/ui'
import { formatDate, parseTags, NOTE_TYPE_OPTIONS } from '@/lib/utils'

interface PageProps {
  searchParams: { search?: string; type?: string }
}

async function getNotes(search?: string, type?: string) {
  const where: Record<string, unknown> = { status: 'published' }
  
  if (search) {
    where.OR = [
      { title: { contains: search } },
      { summary: { contains: search } },
    ]
  }
  
  if (type && type !== 'all') where.type = type

  return prisma.note.findMany({
    where,
    orderBy: { date: 'desc' },
  })
}

export const metadata = {
  title: 'Ghi chú',
  description: 'Các ghi chú, trivia và extras',
}

export default async function NotesPage({ searchParams }: PageProps) {
  const notes = await getNotes(searchParams.search, searchParams.type)

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'trivia':
        return Lightbulb
      case 'author-note':
        return User
      case 'lore':
        return Scroll
      default:
        return FileText
    }
  }

  const getTypeLabel = (type: string) => {
    return NOTE_TYPE_OPTIONS.find((t) => t.value === type)?.label || type
  }

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'trivia':
        return 'bg-blue-100 text-blue-700 dark:bg-blue-900/40 dark:text-blue-300'
      case 'author-note':
        return 'bg-purple-100 text-purple-700 dark:bg-purple-900/40 dark:text-purple-300'
      case 'lore':
        return 'bg-mint-100 text-mint-700 dark:bg-mint-900/40 dark:text-mint-300'
      default:
        return 'bg-gray-100 text-gray-700 dark:bg-gray-800 dark:text-gray-300'
    }
  }

  return (
    <div className="min-h-screen py-12">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="max-w-2xl mb-12 animate-fade-in">
          <h1 className="text-3xl md:text-4xl font-display font-medium mb-4">
            <span className="text-gradient">Ghi chú & Extras</span>
          </h1>
          <p className="text-gray-600 dark:text-gray-400">
            Những điều thú vị về thế giới trong các câu chuyện, 
            ghi chú từ tác giả, và các thông tin bổ sung khác.
          </p>
        </div>

        {/* Filters */}
        <Card className="p-4 mb-8">
          <form className="flex flex-col sm:flex-row gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
              <Input
                name="search"
                placeholder="Tìm kiếm ghi chú..."
                defaultValue={searchParams.search}
                className="pl-10"
              />
            </div>
            <select
              name="type"
              defaultValue={searchParams.type || 'all'}
              className="input sm:w-48"
            >
              <option value="all">Tất cả loại</option>
              {NOTE_TYPE_OPTIONS.map((t) => (
                <option key={t.value} value={t.value}>{t.label}</option>
              ))}
            </select>
            <button type="submit" className="btn-secondary">
              Tìm kiếm
            </button>
          </form>
        </Card>

        {/* Notes List */}
        {notes.length > 0 ? (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {notes.map((note, index) => {
              const Icon = getTypeIcon(note.type)
              const tags = parseTags(note.tags)
              return (
                <Link
                  key={note.id}
                  href={`/notes/${note.slug}`}
                  className="group animate-slide-up"
                  style={{ animationDelay: `${index * 50}ms` }}
                >
                  <Card className="h-full hover:shadow-lg transition-all duration-300 group-hover:-translate-y-1">
                    <div className="flex items-start gap-4">
                      <div className={`p-3 rounded-xl ${getTypeColor(note.type).split(' ')[0]}`}>
                        <Icon className={`h-6 w-6 ${getTypeColor(note.type).split(' ').slice(1).join(' ')}`} />
                      </div>
                      <div className="flex-1 min-w-0">
                        <span className={`text-xs px-2 py-0.5 rounded-full ${getTypeColor(note.type)}`}>
                          {getTypeLabel(note.type)}
                        </span>
                        <h3 className="font-semibold text-lg mt-2 group-hover:text-sakura-500 transition-colors line-clamp-2">
                          {note.title}
                        </h3>
                        <p className="text-sm text-gray-500 dark:text-gray-400 mt-2 line-clamp-2">
                          {note.summary}
                        </p>
                        <p className="text-xs text-gray-400 mt-3">
                          {formatDate(note.date)}
                        </p>
                        {tags.length > 0 && (
                          <div className="flex flex-wrap gap-1 mt-3">
                            {tags.slice(0, 3).map((tag) => (
                              <span key={tag} className="tag text-xs">
                                {tag}
                              </span>
                            ))}
                          </div>
                        )}
                      </div>
                    </div>
                  </Card>
                </Link>
              )
            })}
          </div>
        ) : (
          <Card className="text-center py-16">
            <FileText className="h-12 w-12 mx-auto text-gray-300 mb-4" />
            <h3 className="text-lg font-medium text-gray-600 mb-2">
              Không tìm thấy ghi chú nào
            </h3>
            <p className="text-gray-500">
              {searchParams.search
                ? 'Thử tìm kiếm với từ khóa khác'
                : 'Chưa có ghi chú nào được xuất bản'}
            </p>
          </Card>
        )}
      </div>
    </div>
  )
}

