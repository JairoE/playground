import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'CoderPad Clone - Coding Interview Platform',
  description: 'A full-stack coding interview platform',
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


