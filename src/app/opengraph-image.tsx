import { ImageResponse } from 'next/og'

export const runtime = 'edge'
export const alt = 'Craameer | Redes y directos'
export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          overflow: 'hidden',
          background: '#080014',
        }}
      >
        <img
          src="https://links-crameer.vercel.app/craameer-og.webp"
          width="1200"
          height="630"
          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
        />
      </div>
    ),
    { ...size },
  )
}
