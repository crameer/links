'use client'

import { useEffect } from 'react'

export default function ShareRedirect() {
  useEffect(() => {
    const timer = window.setTimeout(() => {
      window.location.replace('/')
    }, 900)
    return () => window.clearTimeout(timer)
  }, [])

  return (
    <main className="flex min-h-dvh flex-col items-center justify-center gap-4 bg-black px-6 text-center text-white">
      <p className="text-2xl font-black">Craameer</p>
      <p className="text-sm text-white/70">Abriendo mis redes y directos…</p>
      <a className="rounded-xl border border-white/20 px-5 py-3 text-sm font-semibold" href="/">
        Entrar ahora
      </a>
    </main>
  )
}
