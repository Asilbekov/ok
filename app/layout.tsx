import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Siluet Catalog',
  description: 'Интерактивный каталог Siluet, перенесённый из SVG-макетов один-в-один.'
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="ru">
      <body>{children}</body>
    </html>
  )
}
