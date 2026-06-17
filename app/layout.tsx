import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Muhammad Danyal | AI & Full-Stack Web Developer',
  description:
    'AI Engineer Portfolio — Building intelligent systems with Python, Django, Flask, React, Next.js, and modern AI technologies.',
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
