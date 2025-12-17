'use client'

import { Toaster } from 'sonner'

export function ToastProvider() {
  return (
    <Toaster
      position="top-right"
      toastOptions={{
        className: 'glass !bg-white/90 dark:!bg-slate-800/90 !border-white/30 dark:!border-white/10',
        duration: 4000,
      }}
      richColors
    />
  )
}

export { toast } from 'sonner'

