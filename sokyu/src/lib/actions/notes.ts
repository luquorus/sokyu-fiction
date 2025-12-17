'use server'

import { revalidatePath } from 'next/cache'
import { prisma } from '@/lib/prisma'
import { slugify, generateExcerpt, stringifyTags } from '@/lib/utils'
import { z } from 'zod'

const noteSchema = z.object({
  title: z.string().min(1, 'Tiêu đề không được để trống'),
  slug: z.string().optional(),
  type: z.enum(['trivia', 'author-note', 'lore']).default('trivia'),
  summary: z.string().optional(),
  contentMdx: z.string().min(1, 'Nội dung không được để trống'),
  tags: z.array(z.string()).default([]),
  coverImage: z.string().optional(),
  status: z.enum(['draft', 'published']).default('draft'),
})

export type NoteInput = z.infer<typeof noteSchema>

export async function getNotes(options?: {
  status?: string
  search?: string
  type?: string
  take?: number
  skip?: number
}) {
  const { status, search, type, take = 50, skip = 0 } = options || {}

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
  
  if (type && type !== 'all') {
    where.type = type
  }

  const [notes, total] = await Promise.all([
    prisma.note.findMany({
      where,
      orderBy: { updatedAt: 'desc' },
      take,
      skip,
    }),
    prisma.note.count({ where }),
  ])

  return { notes, total }
}

export async function getNote(id: string) {
  return prisma.note.findUnique({
    where: { id },
  })
}

export async function getNoteBySlug(slug: string) {
  return prisma.note.findUnique({
    where: { slug },
  })
}

export async function createNote(data: NoteInput) {
  const validated = noteSchema.parse(data)
  
  const slug = validated.slug || slugify(validated.title)
  
  const existing = await prisma.note.findUnique({ where: { slug } })
  if (existing) {
    throw new Error('Slug đã tồn tại')
  }
  
  const summary = validated.summary || generateExcerpt(validated.contentMdx)

  const note = await prisma.note.create({
    data: {
      title: validated.title,
      slug,
      type: validated.type,
      summary,
      contentMdx: validated.contentMdx,
      tags: stringifyTags(validated.tags),
      coverImage: validated.coverImage || null,
      status: validated.status,
    },
  })

  revalidatePath('/admin/notes')
  revalidatePath('/notes')
  
  return note
}

export async function updateNote(id: string, data: Partial<NoteInput>) {
  const note = await prisma.note.findUnique({ where: { id } })
  if (!note) {
    throw new Error('Note không tồn tại')
  }

  const updateData: Record<string, unknown> = {}

  if (data.title !== undefined) updateData.title = data.title
  
  if (data.slug !== undefined && data.slug !== note.slug) {
    const existing = await prisma.note.findUnique({ where: { slug: data.slug } })
    if (existing && existing.id !== id) {
      throw new Error('Slug đã tồn tại')
    }
    updateData.slug = data.slug
  }
  
  if (data.type !== undefined) updateData.type = data.type
  if (data.summary !== undefined) updateData.summary = data.summary
  if (data.coverImage !== undefined) updateData.coverImage = data.coverImage || null
  if (data.status !== undefined) updateData.status = data.status
  
  if (data.contentMdx !== undefined) {
    updateData.contentMdx = data.contentMdx
    if (!data.summary) {
      updateData.summary = generateExcerpt(data.contentMdx)
    }
  }
  
  if (data.tags !== undefined) {
    updateData.tags = stringifyTags(data.tags)
  }

  const updated = await prisma.note.update({
    where: { id },
    data: updateData,
  })

  revalidatePath('/admin/notes')
  revalidatePath(`/admin/notes/${id}`)
  revalidatePath('/notes')
  revalidatePath(`/notes/${updated.slug}`)
  
  return updated
}

export async function deleteNote(id: string) {
  const note = await prisma.note.findUnique({ where: { id } })
  if (!note) {
    throw new Error('Note không tồn tại')
  }

  await prisma.note.delete({ where: { id } })

  revalidatePath('/admin/notes')
  revalidatePath('/notes')
  
  return { success: true }
}

