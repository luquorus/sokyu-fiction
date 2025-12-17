'use client'

import { useState } from 'react'
import { SessionProvider } from 'next-auth/react'
import { AdminSidebar } from '@/components/admin/sidebar'

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const [collapsed, setCollapsed] = useState(false)

  return (
    <SessionProvider>
      <div className="min-h-screen flex bg-spring dark:bg-spring-dark">
        <AdminSidebar collapsed={collapsed} onToggle={() => setCollapsed(!collapsed)} />
        <main className="flex-1 overflow-auto">
          <div className="container mx-auto p-6">
            {children}
          </div>
        </main>
      </div>
    </SessionProvider>
  )
}

