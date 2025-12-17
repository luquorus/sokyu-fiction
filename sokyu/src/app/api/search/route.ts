import { NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url)
  const query = searchParams.get('q')

  if (!query || query.length < 2) {
    return NextResponse.json({ results: [] })
  }

  const [chapters, characters, notes] = await Promise.all([
    prisma.chapter.findMany({
      where: {
        status: 'published',
        OR: [
          { title: { contains: query } },
          { summary: { contains: query } },
        ],
      },
      select: {
        title: true,
        slug: true,
        summary: true,
        series: true,
      },
      take: 5,
    }),
    prisma.character.findMany({
      where: {
        status: 'published',
        OR: [
          { name: { contains: query } },
          { summary: { contains: query } },
        ],
      },
      select: {
        name: true,
        slug: true,
        summary: true,
        role: true,
      },
      take: 5,
    }),
    prisma.note.findMany({
      where: {
        status: 'published',
        OR: [
          { title: { contains: query } },
          { summary: { contains: query } },
        ],
      },
      select: {
        title: true,
        slug: true,
        summary: true,
        type: true,
      },
      take: 5,
    }),
  ])

  const results = [
    ...chapters.map((c) => ({
      type: 'chapter' as const,
      title: c.title,
      slug: c.slug,
      summary: c.summary,
      meta: c.series,
      href: `/stories/${c.slug}`,
    })),
    ...characters.map((c) => ({
      type: 'character' as const,
      title: c.name,
      slug: c.slug,
      summary: c.summary,
      meta: c.role,
      href: `/characters/${c.slug}`,
    })),
    ...notes.map((n) => ({
      type: 'note' as const,
      title: n.title,
      slug: n.slug,
      summary: n.summary,
      meta: n.type,
      href: `/notes/${n.slug}`,
    })),
  ]

  return NextResponse.json({ results })
}

