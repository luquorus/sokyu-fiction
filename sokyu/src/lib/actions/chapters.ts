'use server'

import { revalidatePath } from 'next/cache'
import { prisma } from '@/lib/prisma'
import { slugify, generateExcerpt, calculateReadingTime, stringifyTags, parseTags } from '@/lib/utils'
import { z } from 'zod'

const chapterSchema = z.object({
  title: z.string().min(1, 'Tiêu đề không được để trống'),
  slug: z.string().optional(),
  series: z.string().optional(),
  chapterNumber: z.number().optional().nullable(),
  summary: z.string().optional(),
  contentMdx: z.string().min(1, 'Nội dung không được để trống'),
  tags: z.array(z.string()).default([]),
  coverImage: z.string().optional(),
  status: z.enum(['draft', 'published']).default('draft'),
  prevSlug: z.string().optional(),
  nextSlug: z.string().optional(),
})

export type ChapterInput = z.infer<typeof chapterSchema>

export async function getChapters(options?: {
  status?: string
  search?: string
  series?: string
  take?: number
  skip?: number
}) {
  const { status, search, series, take = 50, skip = 0 } = options || {}

  const where: Record<string, unknown> = {}
  
  if (status && status !== 'all') {
    where.status = status
  }
  
  if (search) {
    where.OR = [
      { title: { contains: search } },
      { summary: { contains: search } },
    ]
  }
  
  if (series) {
    where.series = series
  }

  const [chapters, total] = await Promise.all([
    prisma.chapter.findMany({
      where,
      orderBy: { updatedAt: 'desc' },
      take,
      skip,
    }),
    prisma.chapter.count({ where }),
  ])

  return { chapters, total }
}

export async function getChapter(id: string) {
  return prisma.chapter.findUnique({
    where: { id },
  })
}

export async function getChapterBySlug(slug: string) {
  return prisma.chapter.findUnique({
    where: { slug },
  })
}

export async function createChapter(data: ChapterInput) {
  const validated = chapterSchema.parse(data)
  
  // Generate slug if not provided
  const slug = validated.slug || slugify(validated.title)
  
  // Check slug uniqueness
  const existing = await prisma.chapter.findUnique({ where: { slug } })
  if (existing) {
    throw new Error('Slug đã tồn tại')
  }
  
  // Auto-generate summary if empty
  const summary = validated.summary || generateExcerpt(validated.contentMdx)
  
  // Calculate reading time
  const readingTime = calculateReadingTime(validated.contentMdx)

  const chapter = await prisma.chapter.create({
    data: {
      title: validated.title,
      slug,
      series: validated.series || null,
      chapterNumber: validated.chapterNumber || null,
      summary,
      contentMdx: validated.contentMdx,
      tags: stringifyTags(validated.tags),
      coverImage: validated.coverImage || null,
      status: validated.status,
      readingTime,
      prevSlug: validated.prevSlug || null,
      nextSlug: validated.nextSlug || null,
    },
  })

  revalidatePath('/admin/chapters')
  revalidatePath('/stories')
  
  return chapter
}

export async function updateChapter(id: string, data: Partial<ChapterInput>) {
  const chapter = await prisma.chapter.findUnique({ where: { id } })
  if (!chapter) {
    throw new Error('Chapter không tồn tại')
  }

  const updateData: Record<string, unknown> = {}

  if (data.title !== undefined) {
    updateData.title = data.title
  }
  
  if (data.slug !== undefined && data.slug !== chapter.slug) {
    const existing = await prisma.chapter.findUnique({ where: { slug: data.slug } })
    if (existing && existing.id !== id) {
      throw new Error('Slug đã tồn tại')
    }
    updateData.slug = data.slug
  }
  
  if (data.series !== undefined) updateData.series = data.series || null
  if (data.chapterNumber !== undefined) updateData.chapterNumber = data.chapterNumber
  if (data.summary !== undefined) updateData.summary = data.summary
  if (data.coverImage !== undefined) updateData.coverImage = data.coverImage || null
  if (data.status !== undefined) updateData.status = data.status
  if (data.prevSlug !== undefined) updateData.prevSlug = data.prevSlug || null
  if (data.nextSlug !== undefined) updateData.nextSlug = data.nextSlug || null
  
  if (data.contentMdx !== undefined) {
    updateData.contentMdx = data.contentMdx
    updateData.readingTime = calculateReadingTime(data.contentMdx)
    if (!data.summary) {
      updateData.summary = generateExcerpt(data.contentMdx)
    }
  }
  
  if (data.tags !== undefined) {
    updateData.tags = stringifyTags(data.tags)
  }

  const updated = await prisma.chapter.update({
    where: { id },
    data: updateData,
  })

  revalidatePath('/admin/chapters')
  revalidatePath(`/admin/chapters/${id}`)
  revalidatePath('/stories')
  revalidatePath(`/stories/${updated.slug}`)
  
  return updated
}

export async function deleteChapter(id: string) {
  const chapter = await prisma.chapter.findUnique({ where: { id } })
  if (!chapter) {
    throw new Error('Chapter không tồn tại')
  }

  await prisma.chapter.delete({ where: { id } })

  revalidatePath('/admin/chapters')
  revalidatePath('/stories')
  
  return { success: true }
}

export async function getSeries() {
  const chapters = await prisma.chapter.findMany({
    where: { series: { not: null } },
    select: { series: true },
    distinct: ['series'],
  })
  
  return chapters.map((c) => c.series).filter(Boolean) as string[]
}

