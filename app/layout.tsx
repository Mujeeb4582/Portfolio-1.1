import type { Metadata, Viewport } from 'next'
import './globals.css'

import { Inter, JetBrains_Mono } from 'next/font/google'
import { PERSONAL_INFO, SITE_URL } from '@/app/lib/constant'

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter-variable',
})

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-jetbrains-variable',
  weight: ['400', '500', '700'],
})

const metadataBase = new URL(SITE_URL)
const title = `${PERSONAL_INFO.name} | ${PERSONAL_INFO.title}`
// The bio's first sentence fits the ~160-character meta description without cutting a word.
const description = `${PERSONAL_INFO.bio.split('. ')[0]}.`

export const metadata: Metadata = {
  metadataBase,
  title,
  description,
  alternates: { canonical: '/' },
  openGraph: {
    title,
    description,
    url: SITE_URL,
    siteName: PERSONAL_INFO.name,
    images: [
      {
        url: '/opengraph-image',
        width: 1200,
        height: 630,
        alt: `${PERSONAL_INFO.name} — ${PERSONAL_INFO.title}`,
      },
    ],
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title,
    description,
  },
}

// matches --color-ground, so the mobile browser bar blends into the page
export const viewport: Viewport = { themeColor: '#1A1E23', colorScheme: 'dark' }

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: PERSONAL_INFO.name,
  jobTitle: PERSONAL_INFO.title,
  email: PERSONAL_INFO.email,
  url: SITE_URL,
  sameAs: [PERSONAL_INFO.github, PERSONAL_INFO.linkedIn],
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className="motion-safe:scroll-smooth" data-scroll-behavior="smooth">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(jsonLd),
          }}
        />
      </head>
      <body
        className={`${inter.variable} ${jetbrainsMono.variable} antialiased font-inter`}
      >
        {children}
      </body>
    </html>
  )
}
