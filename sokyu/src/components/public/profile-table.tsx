'use client'

import { cn, type ProfileData } from '@/lib/utils'

export type { ProfileData }

interface ProfileTableProps {
  data: ProfileData
  className?: string
}

function TableSection({ 
  title, 
  children,
  color = 'sakura'
}: { 
  title: string
  children: React.ReactNode
  color?: 'sakura' | 'sky' | 'mint' | 'purple' | 'amber'
}) {
  const colorClasses = {
    sakura: 'bg-sakura-200 text-sakura-700 dark:bg-sakura-400/30 dark:text-sakura-200',
    sky: 'bg-sky-200 text-sky-700 dark:bg-sky-400/30 dark:text-sky-200',
    mint: 'bg-mint-200 text-mint-700 dark:bg-mint-400/30 dark:text-mint-200',
    purple: 'bg-purple-200 text-purple-700 dark:bg-purple-400/30 dark:text-purple-200',
    amber: 'bg-amber-200 text-amber-700 dark:bg-amber-400/30 dark:text-amber-200',
  }

  return (
    <div className="mb-0">
      <div className={cn('px-3 py-2 text-center font-semibold text-sm', colorClasses[color])}>
        {title}
      </div>
      <div className="divide-y divide-gray-100 dark:divide-gray-700">
        {children}
      </div>
    </div>
  )
}

function TableRow({ label, value }: { label: string; value?: string }) {
  if (!value) return null
  
  return (
    <div className="flex text-sm">
      <div className="w-28 flex-shrink-0 px-3 py-2 bg-gray-50 dark:bg-slate-800/50 font-medium text-gray-600 dark:text-gray-400">
        {label}
      </div>
      <div className="flex-1 px-3 py-2 bg-white dark:bg-slate-800">
        {value}
      </div>
    </div>
  )
}

export function ProfileTable({ data, className }: ProfileTableProps) {
  const hasNameSection = data.nameJP || data.nameEN || data.nameVIE || data.nameOther?.length
  const hasPersonalSection = data.gender || data.birthday || data.height || data.weight || data.bloodType || data.age || data.personalOther?.length
  const hasPlayerSection = data.position || data.team || data.affiliation || data.occupation
  const hasDebutSection = data.debutGame || data.debutAnime || data.debutManga || data.debutNovel
  const hasVoiceSection = data.voiceJP || data.voiceEN

  if (!hasNameSection && !hasPersonalSection && !hasPlayerSection && !hasDebutSection && !hasVoiceSection && !data.customSections?.length) {
    return null
  }

  return (
    <div className={cn('border border-gray-200 dark:border-gray-700 rounded-xl overflow-hidden', className)}>
      {/* Name Section */}
      {hasNameSection && (
        <TableSection title="Name" color="sakura">
          <TableRow label="JP" value={data.nameJP} />
          <TableRow label="EN" value={data.nameEN} />
          <TableRow label="VIE" value={data.nameVIE} />
          {data.nameOther?.map((item, i) => (
            <TableRow key={i} label={item.label} value={item.value} />
          ))}
        </TableSection>
      )}

      {/* Personal Section */}
      {hasPersonalSection && (
        <TableSection title="Personal" color="sakura">
          <TableRow label="Gender" value={data.gender} />
          <TableRow label="Age" value={data.age} />
          <TableRow label="Birthday" value={data.birthday} />
          <TableRow label="Height" value={data.height} />
          <TableRow label="Weight" value={data.weight} />
          <TableRow label="Blood Type" value={data.bloodType} />
          {data.personalOther?.map((item, i) => (
            <TableRow key={i} label={item.label} value={item.value} />
          ))}
        </TableSection>
      )}

      {/* Player/Role Info Section */}
      {hasPlayerSection && (
        <TableSection title="Info" color="sakura">
          <TableRow label="Position" value={data.position} />
          <TableRow label="Team" value={data.team} />
          <TableRow label="Affiliation" value={data.affiliation} />
          <TableRow label="Occupation" value={data.occupation} />
        </TableSection>
      )}

      {/* Debut Section */}
      {hasDebutSection && (
        <TableSection title="Debut" color="sakura">
          <TableRow label="Game" value={data.debutGame} />
          <TableRow label="Anime" value={data.debutAnime} />
          <TableRow label="Manga" value={data.debutManga} />
          <TableRow label="Novel" value={data.debutNovel} />
        </TableSection>
      )}

      {/* Voice Actors Section */}
      {hasVoiceSection && (
        <TableSection title="Voice Actor" color="sakura">
          <TableRow label="Japanese" value={data.voiceJP} />
          <TableRow label="English" value={data.voiceEN} />
        </TableSection>
      )}

      {/* Custom Sections */}
      {data.customSections?.map((section, i) => (
        <TableSection key={i} title={section.title} color="sakura">
          {section.items.map((item, j) => (
            <TableRow key={j} label={item.label} value={item.value} />
          ))}
        </TableSection>
      ))}
    </div>
  )
}

