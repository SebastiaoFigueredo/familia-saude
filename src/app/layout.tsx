import type { Metadata } from 'next'
import { AppShell } from '@/components/navegacao/AppShell'
import './globals.css'

export const metadata: Metadata = {
  title: 'FamíliaSaúde',
  description: 'Acompanhamento de emagrecimento para toda a família',
  manifest: '/manifest.json',
  appleWebApp: {
    capable: true,
    statusBarStyle: 'default',
    title: 'FamíliaSaúde',
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR" className="h-full">
      <head>
        <meta name="theme-color" content="#16a34a" />
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta name="viewport" content="width=device-width, initial-scale=1, maximum-scale=1, user-scalable=no" />
        <link rel="apple-touch-icon" href="/icons/icon-192.png" />
      </head>
      <body className="min-h-full flex flex-col bg-slate-50 text-slate-800 antialiased">
        <AppShell>{children}</AppShell>
      </body>
    </html>
  )
}
