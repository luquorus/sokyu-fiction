import { notFound } from 'next/navigation'
import Link from 'next/link'
import Image from 'next/image'
import { ArrowLeft, ArrowRight, Clock, Calendar, BookOpen, Home } from 'lucide-react'
import { prisma } from '@/lib/prisma'
import { formatDate, parseTags } from '@/lib/utils'
import { Card } from '@/components/ui'
import { MdxContent } from '@/components/public/mdx-content'
import { ReaderControls } from '@/components/public/reader-controls'

interface PageProps {
  params: { slug: string }
}

async function getChapter(slug: string) {
  const chapter = await prisma.chapter.findUnique({
    where: { slug, status: 'published' },
  })
  
  if (!chapter) return null

  // Get prev/next chapters
  const [prevChapter, nextChapter] = await Promise.all([
    chapter.prevSlug
      ? prisma.chapter.findUnique({
          where: { slug: chapter.prevSlug, status: 'published' },
          select: { title: true, slug: true },
        })
      : null,
    chapter.nextSlug
      ? prisma.chapter.findUnique({
          where: { slug: chapter.nextSlug, status: 'published' },
          select: { title: true, slug: true },
        })
      : null,
  ])

  return { chapter, prevChapter, nextChapter }
}

export async function generateMetadata({ params }: PageProps) {
  const data = await getChapter(params.slug)
  if (!data) return { title: 'Không tìm thấy' }
  
  return {
    title: data.chapter.title,
    description: data.chapter.summary,
  }
}

export default async function StoryPage({ params }: PageProps) {
  const data = await getChapter(params.slug)
  
  if (!data) {
    notFound()
  }

  const { chapter, prevChapter, nextChapter } = data
  const tags = parseTags(chapter.tags)

  return (
    <div className="min-h-screen">
      {/* Header */}
      <div className="bg-gradient-to-b from-sakura-50/50 to-transparent dark:from-sakura-900/20 py-8">
        <div className="container mx-auto px-4">
          {/* Breadcrumb */}
          <nav className="flex items-center gap-2 text-sm text-gray-500 mb-6">
            <Link href="/" className="hover:text-sakura-500 flex items-center gap-1">
              <Home className="h-4 w-4" />
            </Link>
            <span>/</span>
            <Link href="/stories" className="hover:text-sakura-500">
              Truyện
            </Link>
            {chapter.series && (
              <>
                <span>/</span>
                <Link
                  href={`/stories?series=${encodeURIComponent(chapter.series)}`}
                  className="hover:text-sakura-500"
                >
                  {chapter.series}
                </Link>
              </>
            )}
          </nav>

          {/* Title Section */}
          <div className="max-w-3xl">
            {chapter.series && (
              <span className="text-sakura-500 text-sm font-medium">
                {chapter.series}
                {chapter.chapterNumber && ` • Chapter ${chapter.chapterNumber}`}
              </span>
            )}
            <h1 className="text-3xl md:text-4xl font-display font-medium mt-2 mb-4">
              {chapter.title}
            </h1>
            <p className="text-gray-600 dark:text-gray-400 mb-4">
              {chapter.summary}
            </p>
            <div className="flex flex-wrap items-center gap-4 text-sm text-gray-500">
              <span className="flex items-center gap-1">
                <Calendar className="h-4 w-4" />
                {formatDate(chapter.date)}
              </span>
              <span className="flex items-center gap-1">
                <Clock className="h-4 w-4" />
                {chapter.readingTime} phút đọc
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
        </div>
      </div>

      {/* Cover Image */}
      {chapter.coverImage && (
        <div className="container mx-auto px-4 -mt-4 mb-8">
          <div className="relative aspect-[21/9] max-w-4xl mx-auto rounded-2xl overflow-hidden shadow-lg">
            <Image
              src={chapter.coverImage}
              alt={chapter.title}
              fill
              className="object-cover"
              priority
            />
          </div>
        </div>
      )}

      {/* Content */}
      <div className="container mx-auto px-4 pb-16">
        <div className="max-w-3xl mx-auto">
          {/* Reader Controls */}
          <ReaderControls />

          {/* Main Content */}
          <Card className="reader-content">
            <article className="prose-sakura">
              <MdxContent content={chapter.contentMdx} />
            </article>
          </Card>

          {/* Navigation */}
          <div className="mt-8 grid grid-cols-2 gap-4">
            {prevChapter ? (
              <Link
                href={`/stories/${prevChapter.slug}`}
                className="group p-4 glass-panel hover:bg-white/50 dark:hover:bg-slate-700/50 transition-all"
              >
                <span className="text-xs text-gray-500 flex items-center gap-1 mb-1">
                  <ArrowLeft className="h-3 w-3" />
                  Chapter trước
                </span>
                <span className="font-medium group-hover:text-sakura-500 transition-colors line-clamp-1">
                  {prevChapter.title}
                </span>
              </Link>
            ) : (
              <div />
            )}
            {nextChapter ? (
              <Link
                href={`/stories/${nextChapter.slug}`}
                className="group p-4 glass-panel hover:bg-white/50 dark:hover:bg-slate-700/50 transition-all text-right"
              >
                <span className="text-xs text-gray-500 flex items-center gap-1 justify-end mb-1">
                  Chapter tiếp
                  <ArrowRight className="h-3 w-3" />
                </span>
                <span className="font-medium group-hover:text-sakura-500 transition-colors line-clamp-1">
                  {nextChapter.title}
                </span>
              </Link>
            ) : (
              <div />
            )}
          </div>

          {/* Back to Stories */}
          <div className="mt-8 text-center">
            <Link
              href="/stories"
              className="inline-flex items-center gap-2 text-gray-500 hover:text-sakura-500 transition-colors"
            >
              <BookOpen className="h-4 w-4" />
              Xem tất cả truyện
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}

