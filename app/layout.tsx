import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'A Little World Made for Manyata',
  description: 'A tiny pastel scrapbook filled with birthday wishes and little memories for Manyata.',
}

export const viewport: Viewport = {
  colorScheme: 'light',
  themeColor: '#fae8e5',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className="antialiased">
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
