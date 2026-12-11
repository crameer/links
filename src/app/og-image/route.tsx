import { ImageResponse } from 'next/og'
import type { ReactElement } from 'react'

export const runtime = 'edge'
export const contentType = 'image/png'
export const size = { width: 1200, height: 630 }

export async function GET() {
  const image = new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          padding: '72px 84px',
          color: 'white',
          background: 'linear-gradient(125deg, #050509 0%, #11101d 58%, #241044 100%)',
          fontFamily: 'Arial, sans-serif',
          position: 'relative',
        }}
      >
        <div style={{ position: 'absolute', right: -90, top: -190, width: 620, height: 620, borderRadius: 310, background: 'radial-gradient(circle, rgba(155,109,255,.55), rgba(91,40,170,.08) 65%, transparent 72%)', display: 'flex' }} />
        <div style={{ display: 'flex', alignItems: 'center', gap: 18, marginBottom: 34 }}>
          <div style={{ width: 18, height: 18, borderRadius: 9, background: '#a78bfa', boxShadow: '0 0 28px #a78bfa' }} />
          <div style={{ fontSize: 26, letterSpacing: 8, color: '#c4b5fd' }}>GAMING · CARS · JDM</div>
        </div>
        <div style={{ fontSize: 112, fontWeight: 900, letterSpacing: -5, lineHeight: 1 }}>CRAAMEER</div>
        <div style={{ marginTop: 24, fontSize: 34, color: '#d8d1e8' }}>Directos, carreras y locuras sobre ruedas.</div>
        <div style={{ display: 'flex', gap: 14, marginTop: 58 }}>
          {['YOUTUBE', 'TWITCH', 'KICK', 'TIKTOK', 'INSTAGRAM'].map((name) => (
            <div key={name} style={{ border: '1px solid rgba(196,181,253,.45)', background: 'rgba(255,255,255,.06)', borderRadius: 18, padding: '12px 19px', fontSize: 17, color: '#eee8ff' }}>{name}</div>
          ))}
        </div>
        <div style={{ position: 'absolute', left: 84, bottom: 38, fontSize: 18, color: '#a78bfa', letterSpacing: 3 }}>LINKS-CRAMEER.VERCEL.APP</div>
      </div>
    ) as unknown as ReactElement,
    { ...size },
  )

  // Social crawlers must be allowed to index and fetch this preview image.
  return new Response(image.body, {
    status: image.status,
    headers: {
      'Content-Type': 'image/png',
      'Content-Length': image.headers.get('content-length') ?? '',
      'Cache-Control': 'public, max-age=86400, s-maxage=86400, stale-while-revalidate=604800',
      'X-Robots-Tag': 'all',
    },
  })
}
