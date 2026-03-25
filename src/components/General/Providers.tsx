'use client'

import { ThemeProvider } from '@/hooks/theme-provider'
import { Analytics } from '@vercel/analytics/next'
import { Suspense } from 'react'

export default function Providers({ children }: { children: React.ReactNode }) {
  return (
    <ThemeProvider
      attribute='class'
      defaultTheme='light'
      disableTransitionOnChange
    >
      <Suspense fallback={null}>{children}</Suspense>
      <Analytics />
    </ThemeProvider>
  )
}
