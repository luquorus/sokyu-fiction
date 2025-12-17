'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { useForm, Controller, useFieldArray } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { Character } from '@prisma/client'
import { Save, Eye, ArrowLeft, Plus, X, ChevronDown, ChevronUp } from 'lucide-react'
import Link from 'next/link'
import { createCharacter, updateCharacter } from '@/lib/actions/characters'
import { slugify, parseTags, parseRelationships, ROLE_OPTIONS } from '@/lib/utils'
import { Button, Input, Textarea, Select, Label, Card, TagsInput } from '@/components/ui'
import { toast } from '@/components/ui/toast'
import { MdxEditor } from '@/components/admin/mdx-editor'
import { ContentPreview } from '@/components/admin/content-preview'
import { ImageUpload } from '@/components/admin/image-upload'
import { parseProfileData, type ProfileData } from '@/lib/utils'

const formSchema = z.object({
  name: z.string().min(1, 'Tên không được để trống'),
  slug: z.string().min(1, 'Slug không được để trống'),
  role: z.string().optional(),
  faction: z.string().optional(),
  summary: z.string().optional(),
  contentMdx: z.string().min(1, 'Nội dung không được để trống'),
  tags: z.array(z.string()),
  coverImage: z.string().optional(),
  firstAppearance: z.string().optional(),
  relationships: z.array(z.object({
    name: z.string(),
    type: z.string(),
    slug: z.string().optional(),
  })),
  status: z.enum(['draft', 'published']),
  // Profile data fields
  profileData: z.object({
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
  }).optional(),
})

type FormData = z.infer<typeof formSchema>

interface CharacterFormProps {
  character?: Character
}

export function CharacterForm({ character }: CharacterFormProps) {
  const router = useRouter()
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [showPreview, setShowPreview] = useState(false)
  const [showProfileSection, setShowProfileSection] = useState(true)

  const existingProfileData = character?.profileData ? parseProfileData(character.profileData) : {}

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
      name: character?.name || '',
      slug: character?.slug || '',
      role: character?.role || '',
      faction: character?.faction || '',
      summary: character?.summary || '',
      contentMdx: character?.contentMdx || `## Profile

**Full Name:**  
**Age:**  
**Birthday:**  
**Height:**  

Basic background information about the character.

## Appearance

Describe the character's physical appearance, clothing style, and any distinctive features.

## Personality

Describe the character's personality traits, behavior patterns, and how they interact with others.

## Plot

Key events and story involvement. What role does this character play in the narrative?

## Relationships

Additional details about relationships with other characters.

## Gallery

Add images here using markdown: ![Description](image-url)

## Trivia

- Interesting facts about the character
- Behind-the-scenes information
- Fun details`,
      tags: character ? parseTags(character.tags) : [],
      coverImage: character?.coverImage || '',
      firstAppearance: character?.firstAppearance || '',
      relationships: character ? parseRelationships(character.relationships) : [],
      status: (character?.status as 'draft' | 'published') || 'draft',
      profileData: {
        nameJP: existingProfileData.nameJP || '',
        nameEN: existingProfileData.nameEN || '',
        nameVIE: existingProfileData.nameVIE || '',
        gender: existingProfileData.gender || '',
        age: existingProfileData.age || '',
        birthday: existingProfileData.birthday || '',
        height: existingProfileData.height || '',
        weight: existingProfileData.weight || '',
        bloodType: existingProfileData.bloodType || '',
        position: existingProfileData.position || '',
        team: existingProfileData.team || '',
        affiliation: existingProfileData.affiliation || '',
        occupation: existingProfileData.occupation || '',
        debutGame: existingProfileData.debutGame || '',
        debutAnime: existingProfileData.debutAnime || '',
        debutManga: existingProfileData.debutManga || '',
        debutNovel: existingProfileData.debutNovel || '',
        voiceJP: existingProfileData.voiceJP || '',
        voiceEN: existingProfileData.voiceEN || '',
      },
    },
  })

  const { fields, append, remove } = useFieldArray({
    control,
    name: 'relationships',
  })

  const name = watch('name')
  const contentMdx = watch('contentMdx')

  useEffect(() => {
    if (!character && name) {
      setValue('slug', slugify(name))
    }
  }, [name, character, setValue])

  const onSubmit = async (data: FormData) => {
    setIsSubmitting(true)
    try {
      // Clean up empty profileData values
      const cleanProfileData: ProfileData = {}
      if (data.profileData) {
        Object.entries(data.profileData).forEach(([key, value]) => {
          if (value && value.trim()) {
            (cleanProfileData as Record<string, string>)[key] = value.trim()
          }
        })
      }

      const submitData = {
        ...data,
        profileData: cleanProfileData,
      }

      if (character) {
        await updateCharacter(character.id, submitData)
        toast.success('Đã cập nhật nhân vật')
      } else {
        await createCharacter(submitData)
        toast.success('Đã tạo nhân vật mới')
      }
      router.push('/admin/characters')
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
          href="/admin/characters"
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
            {character ? 'Cập nhật' : 'Lưu'}
          </Button>
        </div>
      </div>

      <div className={`grid gap-6 ${showPreview ? 'lg:grid-cols-2' : ''}`}>
        <div className="space-y-6">
          {/* Basic Info */}
          <Card>
            <div className="space-y-4">
              <div>
                <Label htmlFor="name" required>Tên nhân vật</Label>
                <Input
                  id="name"
                  {...register('name')}
                  error={!!errors.name}
                  placeholder="Nhập tên nhân vật..."
                />
                {errors.name && (
                  <p className="text-sm text-red-500 mt-1">{errors.name.message}</p>
                )}
              </div>

              <div>
                <Label htmlFor="slug" required>Slug</Label>
                <Input
                  id="slug"
                  {...register('slug')}
                  error={!!errors.slug}
                  placeholder="character-slug"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="role">Vai trò</Label>
                  <Controller
                    name="role"
                    control={control}
                    render={({ field }) => (
                      <Select
                        {...field}
                        options={[
                          { value: '', label: 'Chọn vai trò...' },
                          ...ROLE_OPTIONS,
                        ]}
                      />
                    )}
                  />
                </div>
                <div>
                  <Label htmlFor="faction">Phe phái</Label>
                  <Input
                    id="faction"
                    {...register('faction')}
                    placeholder="Tên phe phái..."
                  />
                </div>
              </div>

              <div>
                <Label htmlFor="summary">Tóm tắt</Label>
                <Textarea
                  id="summary"
                  {...register('summary')}
                  placeholder="Mô tả ngắn về nhân vật..."
                  rows={3}
                />
              </div>

              <div>
                <Label>Ảnh đại diện</Label>
                <Controller
                  name="coverImage"
                  control={control}
                  render={({ field }) => (
                    <ImageUpload
                      value={field.value}
                      onChange={field.onChange}
                      onRemove={() => field.onChange('')}
                      folder="sokyu/characters"
                    />
                  )}
                />
              </div>

              <div>
                <Label htmlFor="firstAppearance">Xuất hiện đầu tiên (slug chapter)</Label>
                <Input
                  id="firstAppearance"
                  {...register('firstAppearance')}
                  placeholder="chapter-slug"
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

          {/* Profile Info Table */}
          <Card>
            <button
              type="button"
              onClick={() => setShowProfileSection(!showProfileSection)}
              className="w-full flex items-center justify-between mb-4"
            >
              <Label className="cursor-pointer">📊 Bảng thông tin (Sidebar)</Label>
              {showProfileSection ? <ChevronUp className="h-5 w-5" /> : <ChevronDown className="h-5 w-5" />}
            </button>

            {showProfileSection && (
              <div className="space-y-6">
                {/* Name Section */}
                <div className="p-4 bg-sakura-50 dark:bg-sakura-900/20 rounded-lg">
                  <p className="font-medium text-sakura-700 dark:text-sakura-300 mb-3">Name</p>
                  <div className="grid grid-cols-3 gap-3">
                    <div>
                      <Label className="text-xs">JP</Label>
                      <Input {...register('profileData.nameJP')} placeholder="日本語名" />
                    </div>
                    <div>
                      <Label className="text-xs">EN</Label>
                      <Input {...register('profileData.nameEN')} placeholder="English Name" />
                    </div>
                    <div>
                      <Label className="text-xs">VIE</Label>
                      <Input {...register('profileData.nameVIE')} placeholder="Tên tiếng Việt" />
                    </div>
                  </div>
                </div>

                {/* Personal Section */}
                <div className="p-4 bg-sky-50 dark:bg-sky-900/20 rounded-lg">
                  <p className="font-medium text-sky-700 dark:text-sky-300 mb-3">Personal</p>
                  <div className="grid grid-cols-3 gap-3">
                    <div>
                      <Label className="text-xs">Gender</Label>
                      <Input {...register('profileData.gender')} placeholder="Female/Male" />
                    </div>
                    <div>
                      <Label className="text-xs">Age</Label>
                      <Input {...register('profileData.age')} placeholder="17" />
                    </div>
                    <div>
                      <Label className="text-xs">Birthday</Label>
                      <Input {...register('profileData.birthday')} placeholder="15/03" />
                    </div>
                    <div>
                      <Label className="text-xs">Height</Label>
                      <Input {...register('profileData.height')} placeholder="159cm" />
                    </div>
                    <div>
                      <Label className="text-xs">Weight</Label>
                      <Input {...register('profileData.weight')} placeholder="42kg" />
                    </div>
                    <div>
                      <Label className="text-xs">Blood Type</Label>
                      <Input {...register('profileData.bloodType')} placeholder="A/B/O/AB" />
                    </div>
                  </div>
                </div>

                {/* Info Section */}
                <div className="p-4 bg-mint-50 dark:bg-mint-900/20 rounded-lg">
                  <p className="font-medium text-mint-700 dark:text-mint-300 mb-3">Info</p>
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <Label className="text-xs">Position</Label>
                      <Input {...register('profileData.position')} placeholder="Coordinator" />
                    </div>
                    <div>
                      <Label className="text-xs">Team</Label>
                      <Input {...register('profileData.team')} placeholder="Team name" />
                    </div>
                    <div>
                      <Label className="text-xs">Affiliation</Label>
                      <Input {...register('profileData.affiliation')} placeholder="Organization" />
                    </div>
                    <div>
                      <Label className="text-xs">Occupation</Label>
                      <Input {...register('profileData.occupation')} placeholder="Student" />
                    </div>
                  </div>
                </div>

                {/* Debut Section */}
                <div className="p-4 bg-purple-50 dark:bg-purple-900/20 rounded-lg">
                  <p className="font-medium text-purple-700 dark:text-purple-300 mb-3">Debut</p>
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <Label className="text-xs">Game</Label>
                      <Input {...register('profileData.debutGame')} placeholder="Game title" />
                    </div>
                    <div>
                      <Label className="text-xs">Anime</Label>
                      <Input {...register('profileData.debutAnime')} placeholder="Anime title" />
                    </div>
                    <div>
                      <Label className="text-xs">Manga</Label>
                      <Input {...register('profileData.debutManga')} placeholder="Manga title" />
                    </div>
                    <div>
                      <Label className="text-xs">Novel</Label>
                      <Input {...register('profileData.debutNovel')} placeholder="Novel title" />
                    </div>
                  </div>
                </div>

                {/* Voice Actor Section */}
                <div className="p-4 bg-amber-50 dark:bg-amber-900/20 rounded-lg">
                  <p className="font-medium text-amber-700 dark:text-amber-300 mb-3">Voice Actor</p>
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <Label className="text-xs">Japanese</Label>
                      <Input {...register('profileData.voiceJP')} placeholder="CV name" />
                    </div>
                    <div>
                      <Label className="text-xs">English</Label>
                      <Input {...register('profileData.voiceEN')} placeholder="VA name" />
                    </div>
                  </div>
                </div>
              </div>
            )}
          </Card>

          {/* Relationships */}
          <Card>
            <div className="flex items-center justify-between mb-4">
              <Label>Mối quan hệ</Label>
              <Button
                type="button"
                variant="ghost"
                size="sm"
                onClick={() => append({ name: '', type: '', slug: '' })}
              >
                <Plus className="h-4 w-4" />
                Thêm
              </Button>
            </div>
            <div className="space-y-3">
              {fields.map((field, index) => (
                <div key={field.id} className="flex items-center gap-2">
                  <Input
                    {...register(`relationships.${index}.name`)}
                    placeholder="Tên nhân vật"
                    className="flex-1"
                  />
                  <Input
                    {...register(`relationships.${index}.type`)}
                    placeholder="Loại quan hệ"
                    className="flex-1"
                  />
                  <Input
                    {...register(`relationships.${index}.slug`)}
                    placeholder="Slug (optional)"
                    className="flex-1"
                  />
                  <button
                    type="button"
                    onClick={() => remove(index)}
                    className="p-2 rounded-lg hover:bg-red-50 dark:hover:bg-red-900/20"
                  >
                    <X className="h-4 w-4 text-red-500" />
                  </button>
                </div>
              ))}
              {fields.length === 0 && (
                <p className="text-sm text-gray-400">Chưa có mối quan hệ nào</p>
              )}
            </div>
          </Card>

          {/* Content Editor */}
          <Card>
            <Label required>Nội dung</Label>
            <div className="mt-2 mb-4 p-3 rounded-lg bg-sky-50 dark:bg-sky-900/20 text-sm">
              <p className="font-medium text-sky-700 dark:text-sky-300 mb-2">📝 Format nội dung:</p>
              <p className="text-sky-600 dark:text-sky-400">
                Sử dụng các heading <code className="bg-sky-100 dark:bg-sky-800 px-1 rounded">## Section</code> để tạo các phân mục:
              </p>
              <div className="flex flex-wrap gap-2 mt-2">
                <span className="px-2 py-0.5 rounded bg-sky-100 dark:bg-sky-800 text-xs">Profile</span>
                <span className="px-2 py-0.5 rounded bg-pink-100 dark:bg-pink-800 text-xs">Appearance</span>
                <span className="px-2 py-0.5 rounded bg-purple-100 dark:bg-purple-800 text-xs">Personality</span>
                <span className="px-2 py-0.5 rounded bg-amber-100 dark:bg-amber-800 text-xs">Plot</span>
                <span className="px-2 py-0.5 rounded bg-red-100 dark:bg-red-800 text-xs">Relationships</span>
                <span className="px-2 py-0.5 rounded bg-green-100 dark:bg-green-800 text-xs">Gallery</span>
                <span className="px-2 py-0.5 rounded bg-cyan-100 dark:bg-cyan-800 text-xs">Trivia</span>
              </div>
            </div>
            <div className="mt-2">
              <Controller
                name="contentMdx"
                control={control}
                render={({ field }) => (
                  <MdxEditor
                    value={field.value}
                    onChange={field.onChange}
                    placeholder="Viết mô tả chi tiết về nhân vật..."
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
