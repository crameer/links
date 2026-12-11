import type { Metadata } from 'next'
import Link from 'next/link'

const shareTitle = 'Craameer | Redes y directos'
const shareDescription =
  'Gaming, coches, JDM y racing. Encuentra todos los canales y directos de Craameer.'
const shareUrl = 'https://links-crameer.vercel.app/compartir'
const shareImage = 'https://links-crameer.vercel.app/og.webp?v=9'

export const metadata: Metadata = {
  title: shareTitle,
  description: shareDescription,
  alternates: { canonical: shareUrl },
  openGraph: {
    type: 'website',
    url: shareUrl,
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
  return (
    <main className="relative flex min-h-dvh flex-col items-center justify-center overflow-hidden bg-black px-6 py-16 text-center text-white">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(155,109,255,0.22),transparent_58%)]" />
      <section className="relative flex w-full max-w-xl flex-col items-center gap-6">
        <p className="text-sm font-bold uppercase tracking-[0.35em] text-violet-300">Gaming · Coches · JDM · Racing</p>
        <h1 className="text-5xl font-black tracking-tight sm:text-7xl">CRAAMEER</h1>
        <p className="max-w-md text-base text-white/70 sm:text-lg">
          Todos mis canales, redes sociales y directos en un solo sitio.
        </p>
        <Link
          href="/"
          className="rounded-xl border border-violet-300/40 bg-violet-500 px-8 py-4 text-sm font-bold text-white shadow-lg shadow-violet-950/40 transition hover:bg-violet-400"
        >
          ENTRAR A MIS REDES
        </Link>
        <p className="text-xs text-white/40">YouTube · Twitch · Kick · TikTok · Instagram · X</p>
      </section>
    </main>
  )
}
