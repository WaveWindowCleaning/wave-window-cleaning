import type { Metadata } from 'next'
import localFont from 'next/font/local'
import './globals.css'
import LocalBusinessSchema from '@/components/LocalBusinessSchema'
import MobileCTABar from '@/components/MobileCTABar'

// Self-hosted so visitors' browsers never contact Google Fonts.
const inter = localFont({
  src: [
    { path: './fonts/Inter-Regular.woff', weight: '400', style: 'normal' },
    { path: './fonts/Inter-Medium.woff', weight: '500', style: 'normal' },
    { path: './fonts/Inter-SemiBold.woff', weight: '600', style: 'normal' },
    { path: './fonts/Inter-Bold.woff', weight: '700', style: 'normal' },
    { path: './fonts/Inter-ExtraBold.woff', weight: '800', style: 'normal' },
    { path: './fonts/Inter-Black.woff', weight: '900', style: 'normal' },
  ],
  variable: '--font-inter',
  display: 'swap',
})

export const metadata: Metadata = {
  title: {
    default: 'Window, Solar & Gutter Cleaning in St. George, UT | Wave Window Cleaning',
    template: '%s | Wave Window Cleaning',
  },
  description:
    'Streak-free window, solar panel and gutter cleaning in St. George, Washington, Hurricane, Santa Clara and Ivins. 7-Day Weather Guarantee. Free quote.',
  authors: [{ name: 'Wave Window Cleaning' }],
  creator: 'Wave Window Cleaning',
  metadataBase: new URL('https://www.cleanwavewindows.com'),
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://www.cleanwavewindows.com',
    siteName: 'Wave Window Cleaning',
    title: 'Wave Window Cleaning | St. George, UT',
    description:
      'Premium window cleaning services in St. George, Utah and surrounding areas. Licensed, insured, 100% Satisfaction Guarantee. Free 7-day weather guarantee with service plans. Se Habla Español.',
    images: [{ url: '/og-image.jpg', width: 1200, height: 630, alt: 'Wave Window Cleaning' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Wave Window Cleaning | St. George, UT',
    description: 'Premium window cleaning services in St. George, Utah.',
  },
  icons: {
    icon: '/logo.png',
    shortcut: '/logo.png',
    apple: '/logo.png',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
    },
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={inter.variable}>
      <head>
        <LocalBusinessSchema />
      </head>
      <body className="bg-white text-charcoal antialiased font-sans pb-14 lg:pb-0">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-[100] focus:bg-white focus:text-brand-navy focus:font-bold focus:px-4 focus:py-2 focus:rounded-lg focus:shadow-lg"
        >
          Skip to main content
        </a>
        {children}
        <MobileCTABar />
      </body>
    </html>
  )
}
