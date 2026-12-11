import type { Metadata } from 'next'
import ShareRedirect from './ShareRedirect'

const shareTitle = 'Craameer | Redes y directos'
const shareDescription =
  'Gaming, coches, JDM y racing. Encuentra todos los canales y directos de Craameer.'
const shareImage = 'https://links-crameer.vercel.app/og.webp?v=9'

export const metadata: Metadata = {
  title: shareTitle,
  description: shareDescription,
  alternates: { canonical: 'https://links-crameer.vercel.app/' },
  openGraph: {
    type: 'website',
    url: 'https://links-crameer.vercel.app/',
    title: shareTitle,
    description: shareDescription,
    siteName: 'Craameer',
    locale: 'es_ES',
    images: [
      {
        url: shareImage,
        width: 1200,
        height: 630,
        type: 'image/webp',
        alt: 'Craameer - Gaming, coches, JDM y racing',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    creator: '@Cr4meer',
    title: shareTitle,
    description: shareDescription,
    images: [shareImage],
  },
}

export default function CompartirPage() {
  return <ShareRedirect />
}
