import type { Metadata } from 'next'
import ShareRedirect from './ShareRedirect'

const shareTitle = 'Craameer | Redes y directos'
const shareDescription =
  'Gaming, coches, JDM y racing. Encuentra todos los canales y directos de Craameer.'

export const metadata: Metadata = {
  title: shareTitle,
  description: shareDescription,
  alternates: { canonical: 'https://links-crameer.vercel.app/compartir' },
  openGraph: {
    type: 'website',
    url: 'https://links-crameer.vercel.app/compartir',
    title: shareTitle,
    description: shareDescription,
    siteName: 'Craameer',
    locale: 'es_ES',
    images: [
      {
        url: 'https://links-crameer.vercel.app/og-image?v=5',
        secureUrl: 'https://links-crameer.vercel.app/og-image?v=5',
        type: 'image/jpeg',
        alt: 'Craameer - Gaming, coches, JDM y racing',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    creator: '@Cr4meer',
    title: shareTitle,
    description: shareDescription,
    images: ['https://links-crameer.vercel.app/og-image?v=5'],
  },
}

export default function CompartirPage() {
  return <ShareRedirect />
}
