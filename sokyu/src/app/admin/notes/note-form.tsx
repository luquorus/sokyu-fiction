'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { useForm, Controller } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { Note } from '@prisma/client'
import { Save, Eye, ArrowLeft } from 'lucide-react'
import Link from 'next/link'
import { createNote, updateNote } from '@/lib/actions/notes'
import { slugify, parseTags, NOTE_TYPE_OPTIONS } from '@/lib/utils'
import { Button, Input, Textarea, Select, Label, Card, TagsInput } from '@/components/ui'
import { toast } from '@/components/ui/toast'
import { MdxEditor } from '@/components/admin/mdx-editor'
import { ContentPreview } from '@/components/admin/content-preview'
import { ImageUpload } from '@/components/admin/image-upload'

const formSchema = z.object({
  title: z.string().min(1, 'Tiêu đề không được để trống'),
  slug: z.string().min(1, 'Slug không được để trống'),
  type: z.enum(['trivia', 'author-note', 'lore']),
  summary: z.string().optional(),
  contentMdx: z.string().min(1, 'Nội dung không được để trống'),
  tags: z.array(z.string()),
  coverImage: z.string().optional(),
  status: z.enum(['draft', 'published']),
})

type FormData = z.infer<typeof formSchema>

interface NoteFormProps {
  note?: Note
}

export function NoteForm({ note }: NoteFormProps) {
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
      title: note?.title || '',
      slug: note?.slug || '',
      type: (note?.type as 'trivia' | 'author-note' | 'lore') || 'trivia',
      summary: note?.summary || '',
      contentMdx: note?.contentMdx || '',
      tags: note ? parseTags(note.tags) : [],
      coverImage: note?.coverImage || '',
      status: (note?.status as 'draft' | 'published') || 'draft',
    },
  })

  const title = watch('title')
  const contentMdx = watch('contentMdx')

  useEffect(() => {
    if (!note && title) {
      setValue('slug', slugify(title))
    }
  }, [title, note, setValue])

  const onSubmit = async (data: FormData) => {
    setIsSubmitting(true)
    try {
      if (note) {
        await updateNote(note.id, data)
        toast.success('Đã cập nhật ghi chú')
      } else {
        await createNote(data)
        toast.success('Đã tạo ghi chú mới')
      }
      router.push('/admin/notes')
      router.refresh()
    } catch (error: any) {
      toast.error(error.message || 'Đã xảy ra lỗi')
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
      <div className="flex items-center justify-between">
        <Link
          href="/admin/notes"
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
            {note ? 'Cập nhật' : 'Lưu'}
          </Button>
        </div>
      </div>

      <div className={`grid gap-6 ${showPreview ? 'lg:grid-cols-2' : ''}`}>
        <div className="space-y-6">
          <Card>
            <div className="space-y-4">
              <div>
                <Label htmlFor="title" required>Tiêu đề</Label>
                <Input
                  id="title"
                  {...register('title')}
                  error={!!errors.title}
                  placeholder="Nhập tiêu đề ghi chú..."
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
                  placeholder="note-slug"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="type">Loại ghi chú</Label>
                  <Controller
                    name="type"
                    control={control}
                    render={({ field }) => (
                      <Select
                        {...field}
                        options={NOTE_TYPE_OPTIONS.map((o) => ({
                          value: o.value,
                          label: o.label,
                        }))}
                      />
                    )}
                  />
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

              <div>
                <Label htmlFor="summary">Tóm tắt</Label>
                <Textarea
                  id="summary"
                  {...register('summary')}
                  placeholder="Tóm tắt ngắn..."
                  rows={3}
                />
              </div>

              <div>
                <Label htmlFor="coverImage">Ảnh bìa (URL)</Label>
                <Input
                  id="coverImage"
                  {...register('coverImage')}
                  placeholder="https://..."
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
                      placeholder="Nhập tag..."
                    />
                  )}
                />
              </div>
            </div>
          </Card>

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
                    placeholder="Viết nội dung ghi chú..."
                  />
                )}
              />
              {errors.contentMdx && (
                <p className="text-sm text-red-500 mt-1">{errors.contentMdx.message}</p>
              )}
            </div>
          </Card>
        </div>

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

