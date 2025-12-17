import Link from 'next/link'
import Image from 'next/image'
import { Clock, BookOpen, Search } from 'lucide-react'
import { prisma } from '@/lib/prisma'
import { Card, Input } from '@/components/ui'
import { formatDate, parseTags } from '@/lib/utils'

interface PageProps {
  searchParams: { search?: string; series?: string }
}

async function getChapters(search?: string, series?: string) {
  const where: Record<string, unknown> = { status: 'published' }
  
  if (search) {
    where.OR = [
      { title: { contains: search } },
      { summary: { contains: search } },
    ]
  }
  
  if (series) {
    where.series = series
  }

  const [chapters, allSeries] = await Promise.all([
    prisma.chapter.findMany({
      where,
      orderBy: [{ series: 'asc' }, { chapterNumber: 'asc' }, { date: 'desc' }],
    }),
    prisma.chapter.findMany({
      where: { status: 'published', series: { not: null } },
      select: { series: true },
      distinct: ['series'],
    }),
  ])

  return { chapters, series: allSeries.map((c) => c.series).filter(Boolean) as string[] }
}

export const metadata = {
  title: 'Truyện',
  description: 'Đọc các câu chuyện hư cấu',
}

export default async function StoriesPage({ searchParams }: PageProps) {
  const { chapters, series } = await getChapters(searchParams.search, searchParams.series)

  // Group chapters by series
  const groupedChapters = chapters.reduce((acc, chapter) => {
    const key = chapter.series || 'Khác'
    if (!acc[key]) acc[key] = []
    acc[key].push(chapter)
    return acc
  }, {} as Record<string, typeof chapters>)

  return (
    <div className="min-h-screen py-12">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="max-w-2xl mb-12 animate-fade-in">
          <h1 className="text-3xl md:text-4xl font-display font-medium mb-4">
            <span className="text-gradient">Truyện</span>
          </h1>
          <p className="text-gray-600 dark:text-gray-400">
            Khám phá những câu chuyện được kể dưới tán hoa anh đào. 
            Mỗi chapter là một hành trình, mỗi trang sách là một kỷ niệm.
          </p>
        </div>

        {/* Filters */}
        <Card className="p-4 mb-8">
          <form className="flex flex-col sm:flex-row gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
              <Input
                name="search"
                placeholder="Tìm kiếm truyện..."
                defaultValue={searchParams.search}
                className="pl-10"
              />
            </div>
            {series.length > 0 && (
              <select
                name="series"
                defaultValue={searchParams.series || ''}
                className="input sm:w-48"
              >
                <option value="">Tất cả series</option>
                {series.map((s) => (
                  <option key={s} value={s}>{s}</option>
                ))}
              </select>
            )}
            <button type="submit" className="btn-secondary">
              Tìm kiếm
            </button>
          </form>
        </Card>

        {/* Chapters by Series */}
        {Object.keys(groupedChapters).length > 0 ? (
          <div className="space-y-12">
            {Object.entries(groupedChapters).map(([seriesName, seriesChapters]) => (
              <section key={seriesName}>
                <h2 className="text-xl font-semibold mb-6 flex items-center gap-2">
                  <BookOpen className="h-5 w-5 text-sakura-500" />
                  {seriesName}
                  <span className="text-sm font-normal text-gray-500">
                    ({seriesChapters.length} chapter)
                  </span>
                </h2>
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {seriesChapters.map((chapter, index) => {
                    const tags = parseTags(chapter.tags)
                    return (
                      <Link
                        key={chapter.id}
                        href={`/stories/${chapter.slug}`}
                        className="group animate-slide-up"
                        style={{ animationDelay: `${index * 50}ms` }}
                      >
                        <Card className="h-full hover:shadow-lg transition-all duration-300 group-hover:-translate-y-1">
                          {chapter.coverImage && (
                            <div className="relative h-40 -mx-6 -mt-6 mb-4 overflow-hidden rounded-t-2xl">
                              <Image
                                src={chapter.coverImage}
                                alt={chapter.title}
                                fill
                                className="object-cover group-hover:scale-105 transition-transform duration-500"
                              />
                              <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                              {chapter.chapterNumber && (
                                <span className="absolute bottom-3 left-3 text-xs px-2 py-1 rounded-full bg-white/20 backdrop-blur text-white">
                                  Chapter {chapter.chapterNumber}
                                </span>
                              )}
                            </div>
                          )}
                          <div>
                            <h3 className="font-semibold text-lg group-hover:text-sakura-500 transition-colors line-clamp-2">
                              {chapter.chapterNumber && !chapter.coverImage && (
                                <span className="text-gray-400 mr-2">Ch.{chapter.chapterNumber}</span>
                              )}
                              {chapter.title}
                            </h3>
                            <p className="text-sm text-gray-500 dark:text-gray-400 mt-2 line-clamp-2">
                              {chapter.summary}
                            </p>
                            <div className="flex items-center gap-3 mt-4 text-xs text-gray-400">
                              <span className="flex items-center gap-1">
                                <Clock className="h-3 w-3" />
                                {chapter.readingTime} phút
                              </span>
                              <span>{formatDate(chapter.date)}</span>
                            </div>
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
                        </Card>
                      </Link>
                    )
                  })}
                </div>
              </section>
            ))}
          </div>
        ) : (
          <Card className="text-center py-16">
            <BookOpen className="h-12 w-12 mx-auto text-gray-300 mb-4" />
            <h3 className="text-lg font-medium text-gray-600 mb-2">
              Không tìm thấy chapter nào
            </h3>
            <p className="text-gray-500">
              {searchParams.search
                ? 'Thử tìm kiếm với từ khóa khác'
                : 'Chưa có chapter nào được xuất bản'}
            </p>
          </Card>
        )}
      </div>
    </div>
  )
}

