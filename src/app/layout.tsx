import type { Metadata } from 'next'
import '@/styles/index.css'
import { AppShell } from '@/components/layout/app-shell'

export const metadata: Metadata = {
  title: 'FINANCE AI — Controle Financeiro Inteligente',
  description:
    'Sistema inteligente de controle financeiro pessoal com importação de prints bancários por IA multimodal.',
  icons: {
    icon: [
      { url: '/icon-192.png', sizes: '192x192', type: 'image/png' },
      { url: '/finance-ai.ico', sizes: 'any' },
    ],
    shortcut: '/finance-ai.ico',
    apple: '/icon-192.png',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang='pt-BR' className='dark' suppressHydrationWarning>
      <body className='antialiased'>
        <AppShell>{children}</AppShell>
      </body>
    </html>
  )
}
