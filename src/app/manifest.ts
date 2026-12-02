import type { MetadataRoute } from 'next'

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'FINANCE AI — Controle Financeiro Inteligente',
    short_name: 'FINANCE AI',
    description:
      'Sistema inteligente de controle financeiro pessoal com planilha mensal, importação de extratos e IA.',
    start_url: '/',
    display: 'standalone',
    background_color: '#0f172a',
    theme_color: '#10b981',
    icons: [
      {
        src: '/icon-192.png',
        sizes: '192x192',
        type: 'image/png',
        purpose: 'any',
      },
      {
        src: '/icon-512.png',
        sizes: '512x512',
        type: 'image/png',
        purpose: 'any',
      },
      {
        src: '/finance-ai.ico',
        sizes: '64x64 32x32 16x16',
        type: 'image/x-icon',
      },
    ],
  }
}
