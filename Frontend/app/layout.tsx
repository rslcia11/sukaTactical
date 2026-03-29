import type { Metadata, Viewport } from 'next'
import { Geist, Geist_Mono } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import { CartProvider } from '@/lib/hooks/use-cart'
import { AuthProvider } from '@/lib/hooks/use-auth'
import './globals.css'

const geist = Geist({ 
  subsets: ['latin'],
  variable: '--font-geist-sans',
})
const geistMono = Geist_Mono({ 
  subsets: ['latin'],
  variable: '--font-geist-mono',
})

export const metadata: Metadata = {
  title: {
    default: 'SUKA Tactical | Equipamiento Táctico Profesional',
    template: '%s | SUKA Tactical',
  },
  description: 'Equipamiento táctico de grado militar para profesionales y entusiastas. Chalecos, mochilas, accesorios y más.',
  keywords: ['equipamiento táctico', 'chalecos tácticos', 'mochilas tácticas', 'equipo militar', 'SUKA Tactical'],
  authors: [{ name: 'SUKA Tactical' }],
  creator: 'SUKA Tactical',
  openGraph: {
    type: 'website',
    locale: 'es_MX',
    url: 'https://sukatactical.com',
    siteName: 'SUKA Tactical',
    title: 'SUKA Tactical | Equipamiento Táctico Profesional',
    description: 'Equipamiento táctico de grado militar para profesionales y entusiastas.',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'SUKA Tactical | Equipamiento Táctico Profesional',
    description: 'Equipamiento táctico de grado militar para profesionales y entusiastas.',
  },
  robots: {
    index: true,
    follow: true,
  },
}

export const viewport: Viewport = {
  themeColor: '#ffffff',
  width: 'device-width',
  initialScale: 1,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="es">
      <body className={`${geist.variable} ${geistMono.variable} font-sans antialiased bg-background text-foreground`}>
        <AuthProvider>
          <CartProvider>
            {children}
          </CartProvider>
        </AuthProvider>
        <Analytics />
      </body>
    </html>
  )
}
