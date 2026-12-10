import { readFile } from 'node:fs/promises'
import path from 'node:path'

export const runtime = 'nodejs'

export async function GET() {
  const encoded = await readFile(
    path.join(process.cwd(), 'public', 'craameer-og-final.jpg.b64'),
    'utf8',
  )
  const image = Buffer.from(encoded.trim(), 'base64')

  return new Response(image, {
    headers: {
      'Content-Type': 'image/jpeg',
      'Content-Length': String(image.length),
      'Cache-Control': 'public, max-age=31536000, immutable',
    },
  })
}
