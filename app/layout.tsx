import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Muhammad Danyal - AI & ML Developer',
  description: 'AI & Machine Learning enthusiast with hands-on experience developing AI-driven solutions using Python, NLP, and Computer Vision.',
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

