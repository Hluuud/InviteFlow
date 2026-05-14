import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'InviteFlow — Convites Digitais Animados',
  description:
    'Crie convites de aniversário animados e personalizados em minutos. Templates premium, editor visual intuitivo e compartilhamento fácil via WhatsApp.',
  keywords: ['convite digital', 'aniversário', 'convite animado', 'festa', 'convite online'],
  openGraph: {
    title: 'InviteFlow — Convites Digitais Animados',
    description: 'Crie convites de aniversário animados e personalizados em minutos.',
    type: 'website',
    locale: 'pt_BR',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'InviteFlow — Convites Digitais Animados',
    description: 'Crie convites de aniversário animados em minutos.',
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="pt-BR" className={`${inter.variable} bg-background`}>
      <body className="font-sans antialiased">
        {children}
      </body>
    </html>
  )
}
