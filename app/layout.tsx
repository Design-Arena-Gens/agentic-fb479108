import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'One Piece Observation Haki Guide',
  description: 'Understanding the different types and levels of Observation Haki in One Piece',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
