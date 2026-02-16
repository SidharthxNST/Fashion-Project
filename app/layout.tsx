import type { Metadata, Viewport } from 'next'
import { Inter, Playfair_Display } from 'next/font/google'
import { Toaster } from 'sonner'
import Navbar from '@/components/velora/navbar'
import { CartProvider } from '@/context/CartContext'

import './globals.css'

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
})

const playfair = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-playfair',
})

export const metadata: Metadata = {
  title: 'VELORA | Luxury Fashion Marketplace',
  description: 'Discover haute couture and premium fashion from the world\'s most prestigious designers. VELORA - Where elegance meets artistry.',
}

export const viewport: Viewport = {
  themeColor: '#1a1a1a',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${playfair.variable}`}>
      <body className="font-sans antialiased">
        <CartProvider>
          <Navbar />
          {children}
          <Toaster position="top-center" />
        </CartProvider>
      </body>
    </html>
  )
}
