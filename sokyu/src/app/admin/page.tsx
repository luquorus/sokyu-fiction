import Link from 'next/link'
import { prisma } from '@/lib/prisma'
import { BookText, Users, FileText, PenLine, Eye, Clock } from 'lucide-react'
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui'
import { formatRelativeDate } from '@/lib/utils'

async function getStats() {
  const [
    totalChapters,
    publishedChapters,
    totalCharacters,
    publishedCharacters,
    totalNotes,
    publishedNotes,
    recentChapters,
    recentCharacters,
    recentNotes,
  ] = await Promise.all([
    prisma.chapter.count(),
    prisma.chapter.count({ where: { status: 'published' } }),
    prisma.character.count(),
    prisma.character.count({ where: { status: 'published' } }),
    prisma.note.count(),
    prisma.note.count({ where: { status: 'published' } }),
    prisma.chapter.findMany({
      take: 5,
      orderBy: { updatedAt: 'desc' },
      select: { id: true, title: true, slug: true, status: true, updatedAt: true },
    }),
    prisma.character.findMany({
      take: 5,
      orderBy: { updatedAt: 'desc' },
      select: { id: true, name: true, slug: true, status: true, updatedAt: true },
    }),
    prisma.note.findMany({
      take: 5,
      orderBy: { updatedAt: 'desc' },
      select: { id: true, title: true, slug: true, status: true, updatedAt: true },
    }),
  ])

  return {
    chapters: { total: totalChapters, published: publishedChapters },
    characters: { total: totalCharacters, published: publishedCharacters },
    notes: { total: totalNotes, published: publishedNotes },
    recentChapters,
    recentCharacters,
    recentNotes,
  }
}

export default async function AdminDashboard() {
  const stats = await getStats()

  const statCards = [
    {
      title: 'Chapters',
      icon: BookText,
      total: stats.chapters.total,
      published: stats.chapters.published,
      href: '/admin/chapters',
      color: 'sky',
    },
    {
      title: 'Characters',
      icon: Users,
      total: stats.characters.total,
      published: stats.characters.published,
      href: '/admin/characters',
      color: 'sakura',
    },
    {
      title: 'Notes',
      icon: FileText,
      total: stats.notes.total,
      published: stats.notes.published,
      href: '/admin/notes',
      color: 'mint',
    },
  ]

  return (
    <div className="space-y-8 animate-fade-in">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-display font-medium text-gradient">
          Dashboard
        </h1>
        <p className="text-gray-600 dark:text-gray-400 mt-1">
          Tổng quan về nội dung của bạn
        </p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {statCards.map((stat) => {
          const Icon = stat.icon
          return (
            <Link key={stat.title} href={stat.href}>
              <Card className="hover:shadow-lg transition-shadow cursor-pointer">
                <CardContent>
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-gray-500 dark:text-gray-400">
                        {stat.title}
                      </p>
                      <p className="text-3xl font-bold mt-1">{stat.total}</p>
                      <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
                        {stat.published} đã xuất bản
                      </p>
                    </div>
                    <div
                      className={`p-4 rounded-xl ${
                        stat.color === 'sky'
                          ? 'bg-sky-100 dark:bg-sky-900/30'
                          : stat.color === 'sakura'
                          ? 'bg-sakura-100 dark:bg-sakura-900/30'
                          : 'bg-mint-100 dark:bg-mint-900/30'
                      }`}
                    >
                      <Icon
                        className={`h-8 w-8 ${
                          stat.color === 'sky'
                            ? 'text-sky-500'
                            : stat.color === 'sakura'
                            ? 'text-sakura-500'
                            : 'text-mint-500'
                        }`}
                      />
                    </div>
                  </div>
                </CardContent>
              </Card>
            </Link>
          )
        })}
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Link
          href="/admin/chapters/new"
          className="flex items-center gap-3 p-4 glass-panel hover:bg-white/50 dark:hover:bg-slate-700/50 transition-colors"
        >
          <div className="p-2 rounded-lg bg-sky-100 dark:bg-sky-900/30">
            <PenLine className="h-5 w-5 text-sky-500" />
          </div>
          <span className="font-medium">Viết chapter mới</span>
        </Link>
        <Link
          href="/admin/characters/new"
          className="flex items-center gap-3 p-4 glass-panel hover:bg-white/50 dark:hover:bg-slate-700/50 transition-colors"
        >
          <div className="p-2 rounded-lg bg-sakura-100 dark:bg-sakura-900/30">
            <Users className="h-5 w-5 text-sakura-500" />
          </div>
          <span className="font-medium">Thêm nhân vật mới</span>
        </Link>
        <Link
          href="/admin/notes/new"
          className="flex items-center gap-3 p-4 glass-panel hover:bg-white/50 dark:hover:bg-slate-700/50 transition-colors"
        >
          <div className="p-2 rounded-lg bg-mint-100 dark:bg-mint-900/30">
            <FileText className="h-5 w-5 text-mint-500" />
          </div>
          <span className="font-medium">Thêm ghi chú mới</span>
        </Link>
      </div>

      {/* Recent Items */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Recent Chapters */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <BookText className="h-5 w-5 text-sky-500" />
              Chapters gần đây
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ul className="space-y-3">
              {stats.recentChapters.map((chapter) => (
                <li key={chapter.id}>
                  <Link
                    href={`/admin/chapters/${chapter.id}`}
                    className="flex items-start justify-between group"
                  >
                    <div className="min-w-0">
                      <p className="font-medium truncate group-hover:text-sky-500 transition-colors">
                        {chapter.title}
                      </p>
                      <p className="text-xs text-gray-500 flex items-center gap-1 mt-0.5">
                        <Clock className="h-3 w-3" />
                        {formatRelativeDate(chapter.updatedAt)}
                      </p>
                    </div>
                    <span
                      className={`text-xs px-2 py-0.5 rounded-full ${
                        chapter.status === 'published'
                          ? 'bg-green-100 text-green-700 dark:bg-green-900/40 dark:text-green-300'
                          : 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/40 dark:text-yellow-300'
                      }`}
                    >
                      {chapter.status === 'published' ? 'Đã đăng' : 'Nháp'}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
            <Link
              href="/admin/chapters"
              className="block text-center text-sm text-sky-500 hover:text-sky-600 mt-4"
            >
              Xem tất cả →
            </Link>
          </CardContent>
        </Card>

        {/* Recent Characters */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Users className="h-5 w-5 text-sakura-500" />
              Nhân vật gần đây
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ul className="space-y-3">
              {stats.recentCharacters.map((character) => (
                <li key={character.id}>
                  <Link
                    href={`/admin/characters/${character.id}`}
                    className="flex items-start justify-between group"
                  >
                    <div className="min-w-0">
                      <p className="font-medium truncate group-hover:text-sakura-500 transition-colors">
                        {character.name}
                      </p>
                      <p className="text-xs text-gray-500 flex items-center gap-1 mt-0.5">
                        <Clock className="h-3 w-3" />
                        {formatRelativeDate(character.updatedAt)}
                      </p>
                    </div>
                    <span
                      className={`text-xs px-2 py-0.5 rounded-full ${
                        character.status === 'published'
                          ? 'bg-green-100 text-green-700 dark:bg-green-900/40 dark:text-green-300'
                          : 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/40 dark:text-yellow-300'
                      }`}
                    >
                      {character.status === 'published' ? 'Đã đăng' : 'Nháp'}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
            <Link
              href="/admin/characters"
              className="block text-center text-sm text-sakura-500 hover:text-sakura-600 mt-4"
            >
              Xem tất cả →
            </Link>
          </CardContent>
        </Card>

        {/* Recent Notes */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <FileText className="h-5 w-5 text-mint-500" />
              Ghi chú gần đây
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ul className="space-y-3">
              {stats.recentNotes.map((note) => (
                <li key={note.id}>
                  <Link
                    href={`/admin/notes/${note.id}`}
                    className="flex items-start justify-between group"
                  >
                    <div className="min-w-0">
                      <p className="font-medium truncate group-hover:text-mint-500 transition-colors">
                        {note.title}
                      </p>
                      <p className="text-xs text-gray-500 flex items-center gap-1 mt-0.5">
                        <Clock className="h-3 w-3" />
                        {formatRelativeDate(note.updatedAt)}
                      </p>
                    </div>
                    <span
                      className={`text-xs px-2 py-0.5 rounded-full ${
                        note.status === 'published'
                          ? 'bg-green-100 text-green-700 dark:bg-green-900/40 dark:text-green-300'
                          : 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/40 dark:text-yellow-300'
                      }`}
                    >
                      {note.status === 'published' ? 'Đã đăng' : 'Nháp'}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
            <Link
              href="/admin/notes"
              className="block text-center text-sm text-mint-500 hover:text-mint-600 mt-4"
            >
              Xem tất cả →
            </Link>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

