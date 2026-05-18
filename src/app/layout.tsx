import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Saul Coding – Slides',
  icons: { icon: '/logo_saul_coding.jpg' },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="vi">
      <body>{children}</body>
    </html>
  )
}
