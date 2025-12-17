'use client'

import { useEffect, useState } from 'react'

interface Petal {
  id: number
  left: number
  size: number
  duration: number
  delay: number
  opacity: number
}

export function SakuraPetals({ count = 15 }: { count?: number }) {
  const [petals, setPetals] = useState<Petal[]>([])
  const [reducedMotion, setReducedMotion] = useState(false)

  useEffect(() => {
    // Check for reduced motion preference
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)')
    setReducedMotion(mediaQuery.matches)

    const handleChange = (e: MediaQueryListEvent) => setReducedMotion(e.matches)
    mediaQuery.addEventListener('change', handleChange)
    return () => mediaQuery.removeEventListener('change', handleChange)
  }, [])

  useEffect(() => {
    if (reducedMotion) {
      setPetals([])
      return
    }

    const newPetals: Petal[] = Array.from({ length: count }, (_, i) => ({
      id: i,
      left: Math.random() * 100,
      size: 8 + Math.random() * 8,
      duration: 8 + Math.random() * 8,
      delay: Math.random() * 10,
      opacity: 0.4 + Math.random() * 0.4,
    }))
    setPetals(newPetals)
  }, [count, reducedMotion])

  if (reducedMotion || petals.length === 0) return null

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0" aria-hidden="true">
      {petals.map((petal) => (
        <div
          key={petal.id}
          className="petal"
          style={{
            left: `${petal.left}%`,
            width: `${petal.size}px`,
            height: `${petal.size}px`,
            opacity: petal.opacity,
            '--duration': `${petal.duration}s`,
            '--delay': `${petal.delay}s`,
          } as React.CSSProperties}
        />
      ))}
    </div>
  )
}

