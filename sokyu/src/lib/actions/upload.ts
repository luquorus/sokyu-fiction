'use server'

import { writeFile, mkdir } from 'fs/promises'
import path from 'path'

const ALLOWED_TYPES = ['image/jpeg', 'image/png', 'image/webp', 'image/gif']
const MAX_SIZE = 5 * 1024 * 1024 // 5MB

export async function uploadImage(formData: FormData): Promise<{ url: string } | { error: string }> {
  try {
    const file = formData.get('file') as File
    
    if (!file) {
      return { error: 'Không có file được chọn' }
    }

    // Validate type
    if (!ALLOWED_TYPES.includes(file.type)) {
      return { error: 'Chỉ chấp nhận file ảnh (JPG, PNG, WebP, GIF)' }
    }

    // Validate size
    if (file.size > MAX_SIZE) {
      return { error: 'File quá lớn (tối đa 5MB)' }
    }

    // Create uploads directory if not exists
    const uploadsDir = path.join(process.cwd(), 'public', 'uploads')
    await mkdir(uploadsDir, { recursive: true })

    // Generate unique filename
    const ext = file.name.split('.').pop()
    const filename = `${Date.now()}-${Math.random().toString(36).substring(2, 8)}.${ext}`
    const filepath = path.join(uploadsDir, filename)

    // Write file
    const bytes = await file.arrayBuffer()
    const buffer = Buffer.from(bytes)
    await writeFile(filepath, buffer)

    return { url: `/uploads/${filename}` }
  } catch (error) {
    console.error('Upload error:', error)
    return { error: 'Lỗi khi upload file' }
  }
}

