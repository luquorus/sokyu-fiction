import type { Metadata } from 'next'
import { ToastProvider } from '@/components/ui/toast'
import './globals.css'

export const metadata: Metadata = {
  title: {
    default: 'Sokyu | Fiction Blog',
    template: '%s | Sokyu',
  },
  description: 'Nơi những câu chuyện được kể dưới tán hoa anh đào',
  keywords: ['fiction', 'stories', 'light novel', 'web novel', 'sakura'],
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="vi" suppressHydrationWarning>
      <body className="min-h-screen antialiased">
        {children}
        <ToastProvider />
      </body>
    </html>
  )
}

