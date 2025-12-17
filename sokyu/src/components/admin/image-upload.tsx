'use client'

import { useState, useCallback } from 'react'
import { CldUploadWidget, CldImage } from 'next-cloudinary'
import { Upload, X, Image as ImageIcon, Loader2 } from 'lucide-react'
import { Button } from '@/components/ui'

interface ImageUploadProps {
  value?: string
  onChange: (url: string) => void
  onRemove?: () => void
  folder?: string
  aspectRatio?: string
  className?: string
}

export function ImageUpload({
  value,
  onChange,
  onRemove,
  folder = 'sokyu',
  aspectRatio = '3:4',
  className = '',
}: ImageUploadProps) {
  const [isUploading, setIsUploading] = useState(false)

  const handleSuccess = useCallback((result: any) => {
    setIsUploading(false)
    if (result?.info?.secure_url) {
      onChange(result.info.secure_url)
    }
  }, [onChange])

  return (
    <div className={className}>
      {value ? (
        <div className="relative group">
          <div className="relative aspect-[3/4] w-full rounded-xl overflow-hidden bg-gray-100 dark:bg-slate-800">
            <img
              src={value}
              alt="Uploaded"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity rounded-xl flex items-center justify-center gap-2">
            <CldUploadWidget
              uploadPreset={process.env.NEXT_PUBLIC_CLOUDINARY_UPLOAD_PRESET}
              options={{
                folder,
                maxFiles: 1,
                resourceType: 'image',
                clientAllowedFormats: ['jpg', 'jpeg', 'png', 'webp', 'gif'],
                maxFileSize: 10000000, // 10MB
              }}
              onSuccess={handleSuccess}
              onOpen={() => setIsUploading(true)}
            >
              {({ open }) => (
                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  onClick={() => open()}
                  className="text-white hover:bg-white/20"
                >
                  <Upload className="h-4 w-4" />
                  Đổi ảnh
                </Button>
              )}
            </CldUploadWidget>
            {onRemove && (
              <Button
                type="button"
                variant="ghost"
                size="sm"
                onClick={onRemove}
                className="text-white hover:bg-red-500/50"
              >
                <X className="h-4 w-4" />
                Xóa
              </Button>
            )}
          </div>
        </div>
      ) : (
        <CldUploadWidget
          uploadPreset={process.env.NEXT_PUBLIC_CLOUDINARY_UPLOAD_PRESET}
          options={{
            folder,
            maxFiles: 1,
            resourceType: 'image',
            clientAllowedFormats: ['jpg', 'jpeg', 'png', 'webp', 'gif'],
            maxFileSize: 10000000,
          }}
          onSuccess={handleSuccess}
          onOpen={() => setIsUploading(true)}
        >
          {({ open }) => (
            <button
              type="button"
              onClick={() => open()}
              disabled={isUploading}
              className="w-full aspect-[3/4] rounded-xl border-2 border-dashed border-gray-300 dark:border-gray-600 hover:border-sakura-400 dark:hover:border-sakura-500 transition-colors flex flex-col items-center justify-center gap-3 text-gray-400 hover:text-sakura-500"
            >
              {isUploading ? (
                <>
                  <Loader2 className="h-10 w-10 animate-spin" />
                  <span className="text-sm">Đang tải lên...</span>
                </>
              ) : (
                <>
                  <ImageIcon className="h-10 w-10" />
                  <span className="text-sm">Click để upload ảnh</span>
                  <span className="text-xs text-gray-400">JPG, PNG, WebP (Max 10MB)</span>
                </>
              )}
            </button>
          )}
        </CldUploadWidget>
      )}
    </div>
  )
}

// Multi-image upload for gallery
interface GalleryUploadProps {
  values: string[]
  onChange: (urls: string[]) => void
  folder?: string
  maxImages?: number
}

export function GalleryUpload({
  values = [],
  onChange,
  folder = 'sokyu/gallery',
  maxImages = 20,
}: GalleryUploadProps) {
  const [isUploading, setIsUploading] = useState(false)

  const handleSuccess = useCallback((result: any) => {
    setIsUploading(false)
    if (result?.info?.secure_url) {
      onChange([...values, result.info.secure_url])
    }
  }, [values, onChange])

  const handleRemove = (index: number) => {
    onChange(values.filter((_, i) => i !== index))
  }

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
        {values.map((url, index) => (
          <div key={index} className="relative group aspect-square">
            <img
              src={url}
              alt={`Gallery ${index + 1}`}
              className="w-full h-full object-cover rounded-lg"
            />
            <button
              type="button"
              onClick={() => handleRemove(index)}
              className="absolute top-2 right-2 p-1.5 rounded-full bg-red-500 text-white opacity-0 group-hover:opacity-100 transition-opacity hover:bg-red-600"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        ))}
        
        {values.length < maxImages && (
          <CldUploadWidget
            uploadPreset={process.env.NEXT_PUBLIC_CLOUDINARY_UPLOAD_PRESET}
            options={{
              folder,
              maxFiles: maxImages - values.length,
              resourceType: 'image',
              clientAllowedFormats: ['jpg', 'jpeg', 'png', 'webp', 'gif'],
              maxFileSize: 10000000,
            }}
            onSuccess={handleSuccess}
            onOpen={() => setIsUploading(true)}
          >
            {({ open }) => (
              <button
                type="button"
                onClick={() => open()}
                disabled={isUploading}
                className="aspect-square rounded-lg border-2 border-dashed border-gray-300 dark:border-gray-600 hover:border-sakura-400 transition-colors flex flex-col items-center justify-center gap-2 text-gray-400 hover:text-sakura-500"
              >
                {isUploading ? (
                  <Loader2 className="h-6 w-6 animate-spin" />
                ) : (
                  <>
                    <Upload className="h-6 w-6" />
                    <span className="text-xs">Thêm ảnh</span>
                  </>
                )}
              </button>
            )}
          </CldUploadWidget>
        )}
      </div>
      <p className="text-xs text-gray-500">
        {values.length}/{maxImages} ảnh
      </p>
    </div>
  )
}

// Simple inline image insert for MDX editor
export function ImageInsertButton({ onInsert }: { onInsert: (markdown: string) => void }) {
  const handleSuccess = (result: any) => {
    if (result?.info?.secure_url) {
      const markdown = `![Ảnh](${result.info.secure_url})`
      onInsert(markdown)
    }
  }

  return (
    <CldUploadWidget
      uploadPreset={process.env.NEXT_PUBLIC_CLOUDINARY_UPLOAD_PRESET}
      options={{
        folder: 'sokyu/content',
        maxFiles: 1,
        resourceType: 'image',
        clientAllowedFormats: ['jpg', 'jpeg', 'png', 'webp', 'gif'],
        maxFileSize: 10000000,
      }}
      onSuccess={handleSuccess}
    >
      {({ open }) => (
        <button
          type="button"
          onClick={() => open()}
          className="p-2 rounded hover:bg-gray-100 dark:hover:bg-slate-700 text-gray-600 dark:text-gray-400"
          title="Chèn ảnh"
        >
          <ImageIcon className="h-4 w-4" />
        </button>
      )}
    </CldUploadWidget>
  )
}

