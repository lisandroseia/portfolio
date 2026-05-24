import { type Metadata } from 'next'

import { site } from '@/lib/site'

import '@/styles/tailwind.css'

const defaultTitle = `${site.name} - Full-Stack Software Engineer`

const ogImage = {
  url: '/og-image.png',
  width: 1200,
  height: 630,
  alt: defaultTitle,
  type: 'image/png',
}

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    template: `%s - ${site.name}`,
    default: defaultTitle,
  },
  description: site.description,
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: site.url,
    siteName: site.name,
    title: defaultTitle,
    description: site.description,
    images: [ogImage],
  },
  twitter: {
    card: 'summary_large_image',
    title: defaultTitle,
    description: site.description,
    images: [ogImage.url],
  },
  icons: {
    icon: [{ url: '/icon.svg', type: 'image/svg+xml' }],
    apple: [{ url: '/apple-icon.svg', type: 'image/svg+xml' }],
  },
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="h-full bg-neutral-950 text-base antialiased">
      <body className="flex min-h-full flex-col">{children}</body>
    </html>
  )
}
