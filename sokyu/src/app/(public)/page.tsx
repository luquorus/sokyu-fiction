import Link from 'next/link'
import Image from 'next/image'
import { BookOpen, Users, FileText, ArrowRight, Clock } from 'lucide-react'
import { prisma } from '@/lib/prisma'
import { Card } from '@/components/ui'
import { formatDate, parseTags } from '@/lib/utils'

async function getHomeData() {
  const [latestChapters, featuredCharacters, recentNotes] = await Promise.all([
    prisma.chapter.findMany({
      where: { status: 'published' },
      orderBy: { date: 'desc' },
      take: 3,
    }),
    prisma.character.findMany({
      where: { status: 'published' },
      orderBy: { updatedAt: 'desc' },
      take: 4,
    }),
    prisma.note.findMany({
      where: { status: 'published' },
      orderBy: { date: 'desc' },
      take: 3,
    }),
  ])

  return { latestChapters, featuredCharacters, recentNotes }
}

export default async function HomePage() {
  const { latestChapters, featuredCharacters, recentNotes } = await getHomeData()

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative py-20 md:py-32 overflow-hidden">
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-3xl mx-auto text-center animate-fade-in">
            <h1 className="font-display text-4xl md:text-6xl font-medium mb-6">
              <span className="text-gradient">Sokyu</span>
            </h1>
            <p className="text-xl md:text-2xl text-gray-600 dark:text-gray-300 mb-4 font-serif italic">
              "Nơi những câu chuyện được kể dưới tán hoa anh đào"
            </p>
            <p className="text-gray-500 dark:text-gray-400 mb-8 max-w-xl mx-auto">
              Chào mừng bạn đến với thế giới của những câu chuyện hư cấu, nơi mỗi trang sách là một hành trình, 
              mỗi nhân vật là một tâm hồn đang chờ được khám phá.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Link
                href="/stories"
                className="btn-sakura text-base px-6 py-3"
              >
                <BookOpen className="h-5 w-5" />
                Bắt đầu đọc
              </Link>
              <Link
                href="/about"
                className="btn-secondary text-base px-6 py-3"
              >
                Giới thiệu
              </Link>
            </div>
          </div>
        </div>

        {/* Decorative elements */}
        <div className="absolute top-1/4 left-10 w-20 h-20 rounded-full bg-sakura-200/30 blur-2xl" />
        <div className="absolute bottom-1/4 right-10 w-32 h-32 rounded-full bg-sky-200/30 blur-2xl" />
      </section>

      {/* Latest Chapters */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="text-2xl md:text-3xl font-display font-medium">
                Chapters mới nhất
              </h2>
              <p className="text-gray-500 dark:text-gray-400 mt-1">
                Tiếp tục cuộc phiêu lưu
              </p>
            </div>
            <Link
              href="/stories"
              className="flex items-center gap-1 text-sakura-500 hover:text-sakura-600 font-medium"
            >
              Xem tất cả
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {latestChapters.map((chapter, index) => {
              const tags = parseTags(chapter.tags)
              return (
                <Link
                  key={chapter.id}
                  href={`/stories/${chapter.slug}`}
                  className="group"
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  <Card className="h-full hover:shadow-lg transition-all duration-300 group-hover:-translate-y-1">
                    {chapter.coverImage && (
                      <div className="relative h-48 -mx-6 -mt-6 mb-4 overflow-hidden rounded-t-2xl">
                        <Image
                          src={chapter.coverImage}
                          alt={chapter.title}
                          fill
                          className="object-cover group-hover:scale-105 transition-transform duration-500"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                        {chapter.series && (
                          <span className="absolute bottom-3 left-3 text-xs px-2 py-1 rounded-full bg-white/20 backdrop-blur text-white">
                            {chapter.series}
                          </span>
                        )}
                      </div>
                    )}
                    <div>
                      <h3 className="font-semibold text-lg group-hover:text-sakura-500 transition-colors line-clamp-2">
                        {chapter.title}
                      </h3>
                      <p className="text-sm text-gray-500 dark:text-gray-400 mt-2 line-clamp-2">
                        {chapter.summary}
                      </p>
                      <div className="flex items-center gap-3 mt-4 text-xs text-gray-400">
                        <span className="flex items-center gap-1">
                          <Clock className="h-3 w-3" />
                          {chapter.readingTime} phút đọc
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

          {latestChapters.length === 0 && (
            <Card className="text-center py-12">
              <p className="text-gray-500">Chưa có chapter nào được xuất bản</p>
            </Card>
          )}
        </div>
      </section>

      {/* Featured Characters */}
      <section className="py-16 bg-white/30 dark:bg-slate-800/30">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="text-2xl md:text-3xl font-display font-medium">
                Nhân vật
              </h2>
              <p className="text-gray-500 dark:text-gray-400 mt-1">
                Những tâm hồn trong câu chuyện
              </p>
            </div>
            <Link
              href="/characters"
              className="flex items-center gap-1 text-sakura-500 hover:text-sakura-600 font-medium"
            >
              Xem tất cả
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
            {featuredCharacters.map((character, index) => (
              <Link
                key={character.id}
                href={`/characters/${character.slug}`}
                className="group"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <Card className="text-center hover:shadow-lg transition-all duration-300 group-hover:-translate-y-1">
                  <div className="relative w-20 h-20 mx-auto mb-4 rounded-full overflow-hidden bg-gradient-to-br from-sakura-200 to-sky-200">
                    {character.coverImage ? (
                      <Image
                        src={character.coverImage}
                        alt={character.name}
                        fill
                        className="object-cover"
                      />
                    ) : (
                      <Users className="h-10 w-10 absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-white/50" />
                    )}
                  </div>
                  <h3 className="font-semibold group-hover:text-sakura-500 transition-colors">
                    {character.name}
                  </h3>
                  {character.role && (
                    <p className="text-sm text-gray-500 dark:text-gray-400 mt-1 capitalize">
                      {character.role}
                    </p>
                  )}
                </Card>
              </Link>
            ))}
          </div>

          {featuredCharacters.length === 0 && (
            <Card className="text-center py-12">
              <p className="text-gray-500">Chưa có nhân vật nào được xuất bản</p>
            </Card>
          )}
        </div>
      </section>

      {/* Recent Notes */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="text-2xl md:text-3xl font-display font-medium">
                Ghi chú & Extras
              </h2>
              <p className="text-gray-500 dark:text-gray-400 mt-1">
                Những điều thú vị khác
              </p>
            </div>
            <Link
              href="/notes"
              className="flex items-center gap-1 text-sakura-500 hover:text-sakura-600 font-medium"
            >
              Xem tất cả
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {recentNotes.map((note, index) => {
              const tags = parseTags(note.tags)
              return (
                <Link
                  key={note.id}
                  href={`/notes/${note.slug}`}
                  className="group"
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  <Card className="h-full hover:shadow-lg transition-all duration-300 group-hover:-translate-y-1">
                    <div className="flex items-start gap-3">
                      <div className={`p-2 rounded-lg ${
                        note.type === 'trivia'
                          ? 'bg-blue-100 dark:bg-blue-900/30'
                          : note.type === 'author-note'
                          ? 'bg-purple-100 dark:bg-purple-900/30'
                          : 'bg-mint-100 dark:bg-mint-900/30'
                      }`}>
                        <FileText className={`h-5 w-5 ${
                          note.type === 'trivia'
                            ? 'text-blue-500'
                            : note.type === 'author-note'
                            ? 'text-purple-500'
                            : 'text-mint-500'
                        }`} />
                      </div>
                      <div className="flex-1 min-w-0">
                        <span className="text-xs text-gray-400 uppercase tracking-wider">
                          {note.type === 'trivia' ? 'Trivia' : note.type === 'author-note' ? 'Ghi chú tác giả' : 'Lore'}
                        </span>
                        <h3 className="font-semibold mt-1 group-hover:text-sakura-500 transition-colors line-clamp-2">
                          {note.title}
                        </h3>
                        <p className="text-sm text-gray-500 dark:text-gray-400 mt-2 line-clamp-2">
                          {note.summary}
                        </p>
                      </div>
                    </div>
                  </Card>
                </Link>
              )
            })}
          </div>

          {recentNotes.length === 0 && (
            <Card className="text-center py-12">
              <p className="text-gray-500">Chưa có ghi chú nào được xuất bản</p>
            </Card>
          )}
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <Card className="text-center py-12 px-6 bg-gradient-to-r from-sakura-50 to-sky-50 dark:from-sakura-900/20 dark:to-sky-900/20">
            <h2 className="text-2xl md:text-3xl font-display font-medium mb-4">
              Sẵn sàng bắt đầu?
            </h2>
            <p className="text-gray-600 dark:text-gray-400 mb-6 max-w-xl mx-auto">
              Hãy để những câu chuyện đưa bạn đến những thế giới mới, 
              nơi giấc mơ và hiện thực hòa quyện dưới tán hoa anh đào.
            </p>
            <Link
              href="/stories"
              className="btn-sakura inline-flex"
            >
              <BookOpen className="h-5 w-5" />
              Khám phá ngay
            </Link>
          </Card>
        </div>
      </section>
    </div>
  )
}

