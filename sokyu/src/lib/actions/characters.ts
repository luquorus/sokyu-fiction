'use server'

import { revalidatePath } from 'next/cache'
import { prisma } from '@/lib/prisma'
import { slugify, generateExcerpt, stringifyTags, stringifyRelationships } from '@/lib/utils'
import { z } from 'zod'

const relationshipSchema = z.object({
  name: z.string(),
  type: z.string(),
  slug: z.string().optional(),
})

const profileDataSchema = z.object({
  nameJP: z.string().optional(),
  nameEN: z.string().optional(),
  nameVIE: z.string().optional(),
  gender: z.string().optional(),
  age: z.string().optional(),
  birthday: z.string().optional(),
  height: z.string().optional(),
  weight: z.string().optional(),
  bloodType: z.string().optional(),
  position: z.string().optional(),
  team: z.string().optional(),
  affiliation: z.string().optional(),
  occupation: z.string().optional(),
  debutGame: z.string().optional(),
  debutAnime: z.string().optional(),
  debutManga: z.string().optional(),
  debutNovel: z.string().optional(),
  voiceJP: z.string().optional(),
  voiceEN: z.string().optional(),
}).optional()

const characterSchema = z.object({
  name: z.string().min(1, 'Tên không được để trống'),
  slug: z.string().optional(),
  role: z.string().optional(),
  faction: z.string().optional(),
  summary: z.string().optional(),
  contentMdx: z.string().min(1, 'Nội dung không được để trống'),
  tags: z.array(z.string()).default([]),
  coverImage: z.string().optional(),
  firstAppearance: z.string().optional(),
  relationships: z.array(relationshipSchema).default([]),
  profileData: profileDataSchema,
  status: z.enum(['draft', 'published']).default('draft'),
})

export type CharacterInput = z.infer<typeof characterSchema>

export async function getCharacters(options?: {
  status?: string
  search?: string
  faction?: string
  role?: string
  take?: number
  skip?: number
}) {
  const { status, search, faction, role, take = 50, skip = 0 } = options || {}

  const where: Record<string, unknown> = {}
  
  if (status && status !== 'all') {
    where.status = status
  }
  
  if (search) {
    where.OR = [
      { name: { contains: search } },
      { summary: { contains: search } },
    ]
  }
  
  if (faction) {
    where.faction = faction
  }
  
  if (role) {
    where.role = role
  }

  const [characters, total] = await Promise.all([
    prisma.character.findMany({
      where,
      orderBy: { updatedAt: 'desc' },
      take,
      skip,
    }),
    prisma.character.count({ where }),
  ])

  return { characters, total }
}

export async function getCharacter(id: string) {
  return prisma.character.findUnique({
    where: { id },
  })
}

export async function getCharacterBySlug(slug: string) {
  return prisma.character.findUnique({
    where: { slug },
  })
}

export async function createCharacter(data: CharacterInput) {
  const validated = characterSchema.parse(data)
  
  const slug = validated.slug || slugify(validated.name)
  
  const existing = await prisma.character.findUnique({ where: { slug } })
  if (existing) {
    throw new Error('Slug đã tồn tại')
  }
  
  const summary = validated.summary || generateExcerpt(validated.contentMdx)

  const character = await prisma.character.create({
    data: {
      name: validated.name,
      slug,
      role: validated.role || null,
      faction: validated.faction || null,
      summary,
      contentMdx: validated.contentMdx,
      tags: stringifyTags(validated.tags),
      coverImage: validated.coverImage || null,
      firstAppearance: validated.firstAppearance || null,
      relationships: stringifyRelationships(validated.relationships),
      profileData: validated.profileData ? JSON.stringify(validated.profileData) : '{}',
      status: validated.status,
    },
  })

  revalidatePath('/admin/characters')
  revalidatePath('/characters')
  
  return character
}

export async function updateCharacter(id: string, data: Partial<CharacterInput>) {
  const character = await prisma.character.findUnique({ where: { id } })
  if (!character) {
    throw new Error('Character không tồn tại')
  }

  const updateData: Record<string, unknown> = {}

  if (data.name !== undefined) updateData.name = data.name
  
  if (data.slug !== undefined && data.slug !== character.slug) {
    const existing = await prisma.character.findUnique({ where: { slug: data.slug } })
    if (existing && existing.id !== id) {
      throw new Error('Slug đã tồn tại')
    }
    updateData.slug = data.slug
  }
  
  if (data.role !== undefined) updateData.role = data.role || null
  if (data.faction !== undefined) updateData.faction = data.faction || null
  if (data.summary !== undefined) updateData.summary = data.summary
  if (data.coverImage !== undefined) updateData.coverImage = data.coverImage || null
  if (data.firstAppearance !== undefined) updateData.firstAppearance = data.firstAppearance || null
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
  
  if (data.relationships !== undefined) {
    updateData.relationships = stringifyRelationships(data.relationships)
  }
  
  if (data.profileData !== undefined) {
    updateData.profileData = JSON.stringify(data.profileData)
  }

  const updated = await prisma.character.update({
    where: { id },
    data: updateData,
  })

  revalidatePath('/admin/characters')
  revalidatePath(`/admin/characters/${id}`)
  revalidatePath('/characters')
  revalidatePath(`/characters/${updated.slug}`)
  
  return updated
}

export async function deleteCharacter(id: string) {
  const character = await prisma.character.findUnique({ where: { id } })
  if (!character) {
    throw new Error('Character không tồn tại')
  }

  await prisma.character.delete({ where: { id } })

  revalidatePath('/admin/characters')
  revalidatePath('/characters')
  
  return { success: true }
}

export async function getFactions() {
  const characters = await prisma.character.findMany({
    where: { faction: { not: null } },
    select: { faction: true },
    distinct: ['faction'],
  })
  
  return characters.map((c) => c.faction).filter(Boolean) as string[]
}

