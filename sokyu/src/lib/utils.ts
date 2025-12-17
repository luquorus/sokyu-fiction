import { clsx, type ClassValue } from 'clsx'
import { twMerge } from 'tailwind-merge'
import slugifyLib from 'slugify'

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function slugify(text: string): string {
  return slugifyLib(text, {
    lower: true,
    strict: true,
    trim: true,
  })
}

export function generateExcerpt(content: string, length: number = 160): string {
  // Strip MDX/Markdown syntax
  const stripped = content
    .replace(/^#{1,6}\s+/gm, '') // headers
    .replace(/\*\*(.+?)\*\*/g, '$1') // bold
    .replace(/\*(.+?)\*/g, '$1') // italic
    .replace(/_(.+?)_/g, '$1') // underscore italic
    .replace(/~~(.+?)~~/g, '$1') // strikethrough
    .replace(/`{3}[\s\S]*?`{3}/g, '') // code blocks
    .replace(/`(.+?)`/g, '$1') // inline code
    .replace(/\[(.+?)\]\(.+?\)/g, '$1') // links
    .replace(/!\[.*?\]\(.+?\)/g, '') // images
    .replace(/^>\s+/gm, '') // blockquotes
    .replace(/^[-*+]\s+/gm, '') // unordered lists
    .replace(/^\d+\.\s+/gm, '') // ordered lists
    .replace(/---+/g, '') // horizontal rules
    .replace(/:::[\s\S]*?:::/g, '') // custom containers
    .replace(/\n+/g, ' ') // newlines to spaces
    .replace(/\s+/g, ' ') // multiple spaces
    .trim()

  if (stripped.length <= length) return stripped
  
  // Try to cut at a word boundary
  const truncated = stripped.slice(0, length)
  const lastSpace = truncated.lastIndexOf(' ')
  return (lastSpace > length * 0.8 ? truncated.slice(0, lastSpace) : truncated) + '...'
}

export function calculateReadingTime(content: string): number {
  const wordsPerMinute = 200
  const stripped = content.replace(/```[\s\S]*?```/g, '') // remove code blocks
  const words = stripped.split(/\s+/).filter(Boolean).length
  return Math.max(1, Math.ceil(words / wordsPerMinute))
}

export function formatDate(date: Date | string): string {
  const d = typeof date === 'string' ? new Date(date) : date
  return d.toLocaleDateString('vi-VN', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  })
}

export function formatRelativeDate(date: Date | string): string {
  const d = typeof date === 'string' ? new Date(date) : date
  const now = new Date()
  const diff = now.getTime() - d.getTime()
  
  const seconds = Math.floor(diff / 1000)
  const minutes = Math.floor(seconds / 60)
  const hours = Math.floor(minutes / 60)
  const days = Math.floor(hours / 24)
  
  if (days > 30) return formatDate(d)
  if (days > 0) return `${days} ngày trước`
  if (hours > 0) return `${hours} giờ trước`
  if (minutes > 0) return `${minutes} phút trước`
  return 'Vừa xong'
}

export function parseTags(tags: string | string[]): string[] {
  if (Array.isArray(tags)) return tags
  try {
    return JSON.parse(tags)
  } catch {
    return []
  }
}

export function stringifyTags(tags: string[]): string {
  return JSON.stringify(tags)
}

export function parseRelationships(json: string): Array<{name: string; type: string; slug?: string}> {
  try {
    return JSON.parse(json)
  } catch {
    return []
  }
}

export function stringifyRelationships(relationships: Array<{name: string; type: string; slug?: string}>): string {
  return JSON.stringify(relationships)
}

export const STATUS_OPTIONS = [
  { value: 'draft', label: 'Bản nháp' },
  { value: 'published', label: 'Đã xuất bản' },
] as const

export const NOTE_TYPE_OPTIONS = [
  { value: 'trivia', label: 'Trivia' },
  { value: 'author-note', label: 'Ghi chú tác giả' },
  { value: 'lore', label: 'Lore' },
] as const

// Profile data types and parser
export interface ProfileData {
  nameJP?: string
  nameEN?: string
  nameVIE?: string
  nameOther?: { label: string; value: string }[]
  gender?: string
  birthday?: string
  height?: string
  weight?: string
  bloodType?: string
  age?: string
  personalOther?: { label: string; value: string }[]
  position?: string
  team?: string
  affiliation?: string
  occupation?: string
  debutGame?: string
  debutAnime?: string
  debutManga?: string
  debutNovel?: string
  voiceJP?: string
  voiceEN?: string
  customSections?: {
    title: string
    items: { label: string; value: string }[]
  }[]
}

export function parseProfileData(json: string): ProfileData {
  try {
    return JSON.parse(json) as ProfileData
  } catch {
    return {}
  }
}

export const ROLE_OPTIONS = [
  { value: 'protagonist', label: 'Nhân vật chính' },
  { value: 'antagonist', label: 'Phản diện' },
  { value: 'supporting', label: 'Nhân vật phụ' },
  { value: 'minor', label: 'Vai nhỏ' },
] as const

