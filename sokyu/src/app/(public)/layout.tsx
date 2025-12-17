import { Navbar } from '@/components/public/navbar'
import { Footer } from '@/components/public/footer'
import { SakuraPetals } from '@/components/decorations/petals'

export default function PublicLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <div className="min-h-screen flex flex-col bg-spring dark:bg-spring-dark">
      <SakuraPetals count={12} />
      <Navbar />
      <main className="flex-1 relative z-10">
        {children}
      </main>
      <Footer />
    </div>
  )
}

