import { imageBase64 } from './image-data'

export const runtime = 'edge'
export const size = { width: 400, height: 225 }

export async function GET() {
  const binary = atob(imageBase64)
  const bytes = Uint8Array.from(binary, (char) => char.charCodeAt(0))

  return new Response(bytes, {
    headers: {
      'Content-Type': 'image/jpeg',
      'Cache-Control': 'public, max-age=86400, s-maxage=86400, stale-while-revalidate=604800',
      'X-Robots-Tag': 'all',
    },
  })
}
