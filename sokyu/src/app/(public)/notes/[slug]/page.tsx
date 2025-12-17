import { notFound } from 'next/navigation'
import Link from 'next/link'
import { Home, FileText, Calendar, Lightbulb, User, Scroll } from 'lucide-react'
import { prisma } from '@/lib/prisma'
import { formatDate, parseTags, NOTE_TYPE_OPTIONS } from '@/lib/utils'
import { Card } from '@/components/ui'
import { MdxContent } from '@/components/public/mdx-content'

interface PageProps {
  params: { slug: string }
}

async function getNote(slug: string) {
  return prisma.note.findUnique({
    where: { slug, status: 'published' },
  })
}

export async function generateMetadata({ params }: PageProps) {
  const note = await getNote(params.slug)
  if (!note) return { title: 'Không tìm thấy' }
  
  return {
    title: note.title,
    description: note.summary,
  }
}

export default async function NotePage({ params }: PageProps) {
  const note = await getNote(params.slug)
  
  if (!note) {
    notFound()
  }

  const tags = parseTags(note.tags)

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

  const Icon = getTypeIcon(note.type)

  return (
    <div className="min-h-screen py-12">
      <div className="container mx-auto px-4">
        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-sm text-gray-500 mb-8">
          <Link href="/" className="hover:text-sakura-500 flex items-center gap-1">
            <Home className="h-4 w-4" />
          </Link>
          <span>/</span>
          <Link href="/notes" className="hover:text-sakura-500">
            Ghi chú
          </Link>
          <span>/</span>
          <span className="text-gray-800 dark:text-gray-200 truncate">{note.title}</span>
        </nav>

        <div className="max-w-3xl mx-auto">
          {/* Header */}
          <div className="mb-8 animate-fade-in">
            <div className="flex items-center gap-3 mb-4">
              <div className={`p-3 rounded-xl ${getTypeColor(note.type).split(' ')[0]}`}>
                <Icon className={`h-6 w-6 ${getTypeColor(note.type).split(' ').slice(1).join(' ')}`} />
              </div>
              <span className={`text-sm px-3 py-1 rounded-full ${getTypeColor(note.type)}`}>
                {getTypeLabel(note.type)}
              </span>
            </div>

            <h1 className="text-3xl md:text-4xl font-display font-medium mb-4">
              {note.title}
            </h1>

            <p className="text-lg text-gray-600 dark:text-gray-400 mb-4">
              {note.summary}
            </p>

            <div className="flex items-center gap-4 text-sm text-gray-500">
              <span className="flex items-center gap-1">
                <Calendar className="h-4 w-4" />
                {formatDate(note.date)}
              </span>
            </div>

            {tags.length > 0 && (
              <div className="flex flex-wrap gap-2 mt-4">
                {tags.map((tag) => (
                  <span key={tag} className="tag">
                    {tag}
                  </span>
                ))}
              </div>
            )}
          </div>

          {/* Content */}
          <Card className="animate-slide-up">
            <div className="prose-sakura">
              <MdxContent content={note.contentMdx} />
            </div>
          </Card>

          {/* Back Link */}
          <div className="mt-8 text-center">
            <Link
              href="/notes"
              className="inline-flex items-center gap-2 text-gray-500 hover:text-sakura-500 transition-colors"
            >
              <FileText className="h-4 w-4" />
              Xem tất cả ghi chú
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}

