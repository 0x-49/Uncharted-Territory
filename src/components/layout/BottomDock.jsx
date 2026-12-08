'use client'
import { useEffect, useRef, useState } from 'react'
import { AFFILIATE_LINK } from '@/constants'

const KEY = 'ut-cookie-consent'

// Stack dock: sticky CTA sits directly above the slim cookie banner. The dock publishes
// --cookie-h and --dock-h on <html>, and body padding-bottom uses --dock-h, so nothing on
// the page ever sits underneath either bar.
export default function BottomDock() {
  const [consent, setConsent] = useState('pending')
  const dockRef = useRef(null)
  const bannerRef = useRef(null)

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(KEY)
      setConsent(raw ? JSON.parse(raw).choice || 'unset' : 'unset')
    } catch {
      setConsent('unset')
    }
  }, [])

  useEffect(() => {
    const root = document.documentElement
    const publish = () => {
      const dockH = dockRef.current ? dockRef.current.offsetHeight : 0
      const cookieH = bannerRef.current ? bannerRef.current.offsetHeight : 0
      root.style.setProperty('--dock-h', `${dockH}px`)
      root.style.setProperty('--cookie-h', `${cookieH}px`)
    }
    publish()
    const ro = new ResizeObserver(publish)
    if (dockRef.current) ro.observe(dockRef.current)
    if (bannerRef.current) ro.observe(bannerRef.current)
    window.addEventListener('resize', publish)
    return () => {
      ro.disconnect()
      window.removeEventListener('resize', publish)
    }
  }, [consent])

  const choose = (choice) => {
    try {
      window.localStorage.setItem(KEY, JSON.stringify({ choice, date: new Date().toISOString().slice(0, 10) }))
    } catch {}
    setConsent(choice)
  }

  const showBanner = consent === 'unset'

  return (
    <div ref={dockRef} className="fixed inset-x-0 bottom-0 z-[70] flex flex-col" data-dock>
      <div className="bg-ut-bg/95 backdrop-blur-xl border-t border-ut-amber/25" data-sticky-cta>
        <div className="max-w-6xl mx-auto px-4 py-2.5 flex items-center justify-between gap-3">
          <p className="text-white/75 text-xs sm:text-sm leading-tight">
            <span className="font-display tracking-wider text-white text-base sm:text-lg mr-2">Uncharted Territory</span>
            <span className="font-mono text-ut-amber">$89.99 / 28 days</span>
          </p>
          <a
            href={AFFILIATE_LINK}
            target="_blank"
            rel="noopener noreferrer sponsored"
            className="shrink-0 inline-flex items-center min-h-[40px] px-4 rounded-lg bg-ut-amber text-black font-semibold text-sm hover:bg-ut-amberl transition-colors"
          >
            Join on Whop
          </a>
        </div>
      </div>
      {showBanner && (
        <div
          ref={bannerRef}
          role="region"
          aria-label="Cookie choice"
          className="bg-ut-card border-t border-white/10"
          data-cookie-banner
        >
          <div className="max-w-6xl mx-auto px-4 py-2.5 flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4">
            <p className="text-white/70 text-xs leading-snug flex-1">
              We use only essential storage, and optional cookies just if you allow them.{' '}
              <a href="/privacy" className="text-ut-amber underline">Read our cookie policy</a>.
            </p>
            <div className="flex gap-2 shrink-0">
              <button
                type="button"
                onClick={() => choose('rejected')}
                className="min-h-[36px] px-4 rounded-lg border border-white/20 text-white/85 text-xs font-medium hover:border-white/40"
              >
                Reject
              </button>
              <button
                type="button"
                onClick={() => choose('accepted')}
                className="min-h-[36px] px-4 rounded-lg bg-white text-black text-xs font-semibold hover:bg-white/90"
              >
                Accept
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
