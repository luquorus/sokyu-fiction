import { notFound } from 'next/navigation'
import Link from 'next/link'
import Image from 'next/image'
import { Home, Users, BookOpen, Heart, User, Palette, Brain, BookText, Users2, ImageIcon, Sparkles } from 'lucide-react'
import { prisma } from '@/lib/prisma'
import { parseTags, parseRelationships, parseProfileData, ROLE_OPTIONS } from '@/lib/utils'
import { Card } from '@/components/ui'
import { MdxContent } from '@/components/public/mdx-content'
import { ProfileTable } from '@/components/public/profile-table'

interface PageProps {
  params: { slug: string }
}

// Section definitions
const sections = [
  { id: 'profile', label: 'Profile', icon: User },
  { id: 'appearance', label: 'Appearance', icon: Palette },
  { id: 'personality', label: 'Personality', icon: Brain },
  { id: 'plot', label: 'Plot', icon: BookText },
  { id: 'relationships', label: 'Relationships', icon: Users2 },
  { id: 'gallery', label: 'Gallery', icon: ImageIcon },
  { id: 'trivia', label: 'Trivia', icon: Sparkles },
]

async function getCharacter(slug: string) {
  return prisma.character.findUnique({
    where: { slug, status: 'published' },
  })
}

export async function generateMetadata({ params }: PageProps) {
  const character = await getCharacter(params.slug)
  if (!character) return { title: 'Không tìm thấy' }
  
  return {
    title: character.name,
    description: character.summary,
  }
}

// Parse content sections from MDX
function parseContentSections(content: string) {
  const sectionRegex = /##\s*(Profile|Appearance|Personality|Plot|Relationships|Gallery|Trivia)\s*\n([\s\S]*?)(?=##\s*(?:Profile|Appearance|Personality|Plot|Relationships|Gallery|Trivia)|$)/gi
  
  const result: Record<string, string> = {}
  let match
  
  while ((match = sectionRegex.exec(content)) !== null) {
    const sectionName = match[1].toLowerCase()
    result[sectionName] = match[2].trim()
  }
  
  return result
}

export default async function CharacterPage({ params }: PageProps) {
  const character = await getCharacter(params.slug)
  
  if (!character) {
    notFound()
  }

  const tags = parseTags(character.tags)
  const relationships = parseRelationships(character.relationships)
  const contentSections = parseContentSections(character.contentMdx)
  const profileData = parseProfileData(character.profileData || '{}')

  const getRoleLabel = (role: string | null) => {
    if (!role) return null
    return ROLE_OPTIONS.find((r) => r.value === role)?.label || role
  }

  return (
    <div className="min-h-screen py-12">
      <div className="container mx-auto px-4">
        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-sm text-gray-500 mb-8">
          <Link href="/" className="hover:text-sakura-500 flex items-center gap-1">
            <Home className="h-4 w-4" />
          </Link>
          <span>/</span>
          <Link href="/characters" className="hover:text-sakura-500">
            Nhân vật
          </Link>
          <span>/</span>
          <span className="text-gray-800 dark:text-gray-200">{character.name}</span>
        </nav>

        <div className="grid lg:grid-cols-4 gap-8">
          {/* Left Sidebar - Character Info */}
          <div className="lg:col-span-1">
            <Card className="sticky top-24">
              {/* Avatar */}
              <div className="relative w-full aspect-[3/4] mb-4 rounded-xl overflow-hidden bg-gradient-to-br from-sakura-200 to-sky-200">
                {character.coverImage ? (
                  <Image
                    src={character.coverImage}
                    alt={character.name}
                    fill
                    className="object-cover"
                  />
                ) : (
                  <Users className="h-20 w-20 absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-white/50" />
                )}
              </div>

              <h1 className="text-2xl font-display font-medium text-center mb-2">
                {character.name}
              </h1>

              {character.role && (
                <p className="text-center text-sakura-500 font-medium mb-4">
                  {getRoleLabel(character.role)}
                </p>
              )}

              {/* Profile Info Table */}
              <ProfileTable data={profileData} className="mb-4" />

              {/* Character Stats (legacy) */}
              {(character.faction || character.firstAppearance) && !Object.keys(profileData).length && (
                <div className="space-y-3 border-t border-gray-100 dark:border-gray-800 pt-4">
                  {character.faction && (
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-gray-500">Phe phái</span>
                      <span className="font-medium text-sky-600 dark:text-sky-400">{character.faction}</span>
                    </div>
                  )}
                  {character.firstAppearance && (
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-gray-500">Xuất hiện đầu</span>
                      <Link
                        href={`/stories/${character.firstAppearance}`}
                        className="text-sakura-500 hover:text-sakura-600 flex items-center gap-1"
                      >
                        <BookOpen className="h-3 w-3" />
                        Đọc
                      </Link>
                    </div>
                  )}
                </div>
              )}

              {/* Tags */}
              {tags.length > 0 && (
                <div className="border-t border-gray-100 dark:border-gray-800 pt-4 mt-4">
                  <p className="text-sm text-gray-500 mb-2">Tags</p>
                  <div className="flex flex-wrap gap-1">
                    {tags.map((tag) => (
                      <span key={tag} className="tag text-xs">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {/* Table of Contents */}
              <div className="border-t border-gray-100 dark:border-gray-800 pt-4 mt-4">
                <p className="text-sm text-gray-500 mb-3">Mục lục</p>
                <nav className="space-y-1">
                  {sections.map((section) => {
                    const Icon = section.icon
                    const hasContent = contentSections[section.id]
                    return (
                      <a
                        key={section.id}
                        href={`#${section.id}`}
                        className={`flex items-center gap-2 px-3 py-2 rounded-lg text-sm transition-all ${
                          hasContent
                            ? 'hover:bg-sakura-50 dark:hover:bg-sakura-900/20 text-gray-700 dark:text-gray-300'
                            : 'text-gray-400 dark:text-gray-600 cursor-default pointer-events-none'
                        }`}
                      >
                        <Icon className="h-4 w-4" />
                        {section.label}
                      </a>
                    )
                  })}
                </nav>
              </div>
            </Card>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-3 space-y-8">
            {/* Summary */}
            {character.summary && (
              <Card className="border-l-4 border-sakura-400">
                <p className="text-lg text-gray-600 dark:text-gray-400 italic">
                  "{character.summary}"
                </p>
              </Card>
            )}

            {/* Profile Section */}
            {contentSections.profile && (
              <section id="profile" className="scroll-mt-24">
                <Card>
                  <div className="flex items-center gap-3 mb-4">
                    <div className="p-2 rounded-lg bg-sky-100 dark:bg-sky-900/30">
                      <User className="h-5 w-5 text-sky-500" />
                    </div>
                    <h2 className="text-xl font-display font-medium">Profile</h2>
                  </div>
                  <div className="prose-sakura">
                    <MdxContent content={contentSections.profile} />
                  </div>
                </Card>
              </section>
            )}

            {/* Appearance Section */}
            {contentSections.appearance && (
              <section id="appearance" className="scroll-mt-24">
                <Card>
                  <div className="flex items-center gap-3 mb-4">
                    <div className="p-2 rounded-lg bg-pink-100 dark:bg-pink-900/30">
                      <Palette className="h-5 w-5 text-pink-500" />
                    </div>
                    <h2 className="text-xl font-display font-medium">Appearance</h2>
                  </div>
                  <div className="prose-sakura">
                    <MdxContent content={contentSections.appearance} />
                  </div>
                </Card>
              </section>
            )}

            {/* Personality Section */}
            {contentSections.personality && (
              <section id="personality" className="scroll-mt-24">
                <Card>
                  <div className="flex items-center gap-3 mb-4">
                    <div className="p-2 rounded-lg bg-purple-100 dark:bg-purple-900/30">
                      <Brain className="h-5 w-5 text-purple-500" />
                    </div>
                    <h2 className="text-xl font-display font-medium">Personality</h2>
                  </div>
                  <div className="prose-sakura">
                    <MdxContent content={contentSections.personality} />
                  </div>
                </Card>
              </section>
            )}

            {/* Plot Section */}
            {contentSections.plot && (
              <section id="plot" className="scroll-mt-24">
                <Card>
                  <div className="flex items-center gap-3 mb-4">
                    <div className="p-2 rounded-lg bg-amber-100 dark:bg-amber-900/30">
                      <BookText className="h-5 w-5 text-amber-500" />
                    </div>
                    <h2 className="text-xl font-display font-medium">Plot</h2>
                  </div>
                  <div className="prose-sakura">
                    <MdxContent content={contentSections.plot} />
                  </div>
                </Card>
              </section>
            )}

            {/* Relationships Section */}
            <section id="relationships" className="scroll-mt-24">
              <Card>
                <div className="flex items-center gap-3 mb-4">
                  <div className="p-2 rounded-lg bg-red-100 dark:bg-red-900/30">
                    <Heart className="h-5 w-5 text-red-500" />
                  </div>
                  <h2 className="text-xl font-display font-medium">Relationships</h2>
                </div>
                
                {relationships.length > 0 ? (
                  <div className="grid sm:grid-cols-2 gap-4">
                    {relationships.map((rel, index) => (
                      <div
                        key={index}
                        className="flex items-center gap-3 p-3 rounded-xl bg-gray-50 dark:bg-slate-800/50"
                      >
                        <div className="w-10 h-10 rounded-full bg-gradient-to-br from-sakura-200 to-sky-200 flex items-center justify-center">
                          <Users className="h-5 w-5 text-white/70" />
                        </div>
                        <div className="flex-1">
                          {rel.slug ? (
                            <Link
                              href={`/characters/${rel.slug}`}
                              className="font-medium text-sakura-500 hover:text-sakura-600"
                            >
                              {rel.name}
                            </Link>
                          ) : (
                            <span className="font-medium">{rel.name}</span>
                          )}
                          <p className="text-xs text-gray-500">{rel.type}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="text-gray-500 italic">Chưa có thông tin về mối quan hệ.</p>
                )}

                {contentSections.relationships && (
                  <div className="mt-4 pt-4 border-t border-gray-100 dark:border-gray-800 prose-sakura">
                    <MdxContent content={contentSections.relationships} />
                  </div>
                )}
              </Card>
            </section>

            {/* Gallery Section */}
            {contentSections.gallery && (
              <section id="gallery" className="scroll-mt-24">
                <Card>
                  <div className="flex items-center gap-3 mb-4">
                    <div className="p-2 rounded-lg bg-green-100 dark:bg-green-900/30">
                      <ImageIcon className="h-5 w-5 text-green-500" />
                    </div>
                    <h2 className="text-xl font-display font-medium">Gallery</h2>
                  </div>
                  <div className="prose-sakura">
                    <MdxContent content={contentSections.gallery} />
                  </div>
                </Card>
              </section>
            )}

            {/* Trivia Section */}
            {contentSections.trivia && (
              <section id="trivia" className="scroll-mt-24">
                <Card>
                  <div className="flex items-center gap-3 mb-4">
                    <div className="p-2 rounded-lg bg-cyan-100 dark:bg-cyan-900/30">
                      <Sparkles className="h-5 w-5 text-cyan-500" />
                    </div>
                    <h2 className="text-xl font-display font-medium">Trivia</h2>
                  </div>
                  <div className="prose-sakura">
                    <MdxContent content={contentSections.trivia} />
                  </div>
                </Card>
              </section>
            )}

            {/* Back Link */}
            <div className="text-center pt-8">
              <Link
                href="/characters"
                className="inline-flex items-center gap-2 text-gray-500 hover:text-sakura-500 transition-colors"
              >
                <Users className="h-4 w-4" />
                Xem tất cả nhân vật
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
