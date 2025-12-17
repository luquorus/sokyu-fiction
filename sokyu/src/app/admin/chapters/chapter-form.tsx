'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { useForm, Controller } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { Chapter } from '@prisma/client'
import { Save, Eye, ArrowLeft } from 'lucide-react'
import Link from 'next/link'
import { createChapter, updateChapter } from '@/lib/actions/chapters'
import { slugify, parseTags } from '@/lib/utils'
import { Button, Input, Textarea, Select, Label, Card, TagsInput } from '@/components/ui'
import { toast } from '@/components/ui/toast'
import { MdxEditor } from '@/components/admin/mdx-editor'
import { ContentPreview } from '@/components/admin/content-preview'
import { ImageUpload } from '@/components/admin/image-upload'

const formSchema = z.object({
  title: z.string().min(1, 'Tiêu đề không được để trống'),
  slug: z.string().min(1, 'Slug không được để trống'),
  series: z.string().optional(),
  chapterNumber: z.number().nullable().optional(),
  summary: z.string().optional(),
  contentMdx: z.string().min(1, 'Nội dung không được để trống'),
  tags: z.array(z.string()),
  coverImage: z.string().optional(),
  status: z.enum(['draft', 'published']),
  prevSlug: z.string().optional(),
  nextSlug: z.string().optional(),
})

type FormData = z.infer<typeof formSchema>

interface ChapterFormProps {
  chapter?: Chapter
}

export function ChapterForm({ chapter }: ChapterFormProps) {
  const router = useRouter()
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [showPreview, setShowPreview] = useState(false)

  const {
    register,
    control,
    handleSubmit,
    watch,
    setValue,
    formState: { errors },
  } = useForm<FormData>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      title: chapter?.title || '',
      slug: chapter?.slug || '',
      series: chapter?.series || '',
      chapterNumber: chapter?.chapterNumber || null,
      summary: chapter?.summary || '',
      contentMdx: chapter?.contentMdx || '',
      tags: chapter ? parseTags(chapter.tags) : [],
      coverImage: chapter?.coverImage || '',
      status: (chapter?.status as 'draft' | 'published') || 'draft',
      prevSlug: chapter?.prevSlug || '',
      nextSlug: chapter?.nextSlug || '',
    },
  })

  const title = watch('title')
  const contentMdx = watch('contentMdx')

  // Auto-generate slug from title
  useEffect(() => {
    if (!chapter && title) {
      setValue('slug', slugify(title))
    }
  }, [title, chapter, setValue])

  const onSubmit = async (data: FormData) => {
    setIsSubmitting(true)
    try {
      if (chapter) {
        await updateChapter(chapter.id, {
          ...data,
          chapterNumber: data.chapterNumber || undefined,
        })
        toast.success('Đã cập nhật chapter')
      } else {
        await createChapter({
          ...data,
          chapterNumber: data.chapterNumber || undefined,
        })
        toast.success('Đã tạo chapter mới')
      }
      router.push('/admin/chapters')
      router.refresh()
    } catch (error: any) {
      toast.error(error.message || 'Đã xảy ra lỗi')
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
      {/* Header Actions */}
      <div className="flex items-center justify-between">
        <Link
          href="/admin/chapters"
          className="flex items-center gap-2 text-gray-500 hover:text-gray-700 dark:hover:text-gray-300"
        >
          <ArrowLeft className="h-4 w-4" />
          Quay lại
        </Link>
        <div className="flex items-center gap-3">
          <Button
            type="button"
            variant="ghost"
            onClick={() => setShowPreview(!showPreview)}
          >
            <Eye className="h-4 w-4" />
            {showPreview ? 'Ẩn preview' : 'Xem trước'}
          </Button>
          <Button type="submit" variant="sakura" isLoading={isSubmitting}>
            <Save className="h-4 w-4" />
            {chapter ? 'Cập nhật' : 'Lưu'}
          </Button>
        </div>
      </div>

      <div className={`grid gap-6 ${showPreview ? 'lg:grid-cols-2' : ''}`}>
        {/* Form Fields */}
        <div className="space-y-6">
          {/* Basic Info */}
          <Card>
            <div className="space-y-4">
              <div>
                <Label htmlFor="title" required>Tiêu đề</Label>
                <Input
                  id="title"
                  {...register('title')}
                  error={!!errors.title}
                  placeholder="Nhập tiêu đề chapter..."
                />
                {errors.title && (
                  <p className="text-sm text-red-500 mt-1">{errors.title.message}</p>
                )}
              </div>

              <div>
                <Label htmlFor="slug" required>Slug</Label>
                <Input
                  id="slug"
                  {...register('slug')}
                  error={!!errors.slug}
                  placeholder="chapter-slug"
                />
                {errors.slug && (
                  <p className="text-sm text-red-500 mt-1">{errors.slug.message}</p>
                )}
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="series">Series</Label>
                  <Input
                    id="series"
                    {...register('series')}
                    placeholder="Tên series..."
                  />
                </div>
                <div>
                  <Label htmlFor="chapterNumber">Số chapter</Label>
                  <Input
                    id="chapterNumber"
                    type="number"
                    {...register('chapterNumber', { valueAsNumber: true })}
                    placeholder="1"
                  />
                </div>
              </div>

              <div>
                <Label htmlFor="summary">Tóm tắt</Label>
                <Textarea
                  id="summary"
                  {...register('summary')}
                  placeholder="Tóm tắt ngắn về chapter (để trống sẽ tự động tạo)"
                  rows={3}
                />
              </div>

              <div>
                <Label>Ảnh bìa</Label>
                <Controller
                  name="coverImage"
                  control={control}
                  render={({ field }) => (
                    <ImageUpload
                      value={field.value}
                      onChange={field.onChange}
                      onRemove={() => field.onChange('')}
                      folder="sokyu/chapters"
                    />
                  )}
                />
              </div>

              <div>
                <Label>Tags</Label>
                <Controller
                  name="tags"
                  control={control}
                  render={({ field }) => (
                    <TagsInput
                      value={field.value}
                      onChange={field.onChange}
                      placeholder="Nhập tag và nhấn Enter..."
                    />
                  )}
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="prevSlug">Chapter trước (slug)</Label>
                  <Input
                    id="prevSlug"
                    {...register('prevSlug')}
                    placeholder="previous-chapter-slug"
                  />
                </div>
                <div>
                  <Label htmlFor="nextSlug">Chapter sau (slug)</Label>
                  <Input
                    id="nextSlug"
                    {...register('nextSlug')}
                    placeholder="next-chapter-slug"
                  />
                </div>
              </div>

              <div>
                <Label htmlFor="status">Trạng thái</Label>
                <Controller
                  name="status"
                  control={control}
                  render={({ field }) => (
                    <Select
                      {...field}
                      options={[
                        { value: 'draft', label: 'Bản nháp' },
                        { value: 'published', label: 'Xuất bản' },
                      ]}
                    />
                  )}
                />
              </div>
            </div>
          </Card>

          {/* Content Editor */}
          <Card>
            <Label required>Nội dung</Label>
            <div className="mt-2">
              <Controller
                name="contentMdx"
                control={control}
                render={({ field }) => (
                  <MdxEditor
                    value={field.value}
                    onChange={field.onChange}
                    placeholder="Viết nội dung chapter ở đây..."
                  />
                )}
              />
              {errors.contentMdx && (
                <p className="text-sm text-red-500 mt-1">{errors.contentMdx.message}</p>
              )}
            </div>
          </Card>
        </div>

        {/* Preview Panel */}
        {showPreview && (
          <div className="lg:sticky lg:top-6 lg:self-start">
            <Card>
              <h3 className="font-semibold mb-4">Xem trước</h3>
              <ContentPreview content={contentMdx} />
            </Card>
          </div>
        )}
      </div>
    </form>
  )
}

