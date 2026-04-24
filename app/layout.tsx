import type { Metadata } from 'next'
import { Nunito } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import { Toaster } from '@/components/ui/toaster'
import './globals.css'

const nunito = Nunito({ 
  subsets: ["latin"],
  variable: '--font-nunito',
  weight: ['400', '500', '600', '700', '800', '900']
});

export const metadata: Metadata = {
  title: 'TitipPaw - Premium Pet Hotel & Boarding',
  description: 'Your trusted pet hotel for dogs and cats. Professional pet boarding, grooming, and daycare services. Because your furry friends deserve the best!',
  generator: 'TitipPaw',
  keywords: ['pet hotel', 'pet boarding', 'dog hotel', 'cat hotel', 'pet care', 'pet grooming', 'pet daycare'],
  icons: {
    icon: '/images/titippaw-logo.png',
    apple: '/images/titippaw-logo.png',
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${nunito.variable} font-sans antialiased`}>
        {children}
        <Toaster />
        <Analytics />
      </body>
    </html>
  )
}
