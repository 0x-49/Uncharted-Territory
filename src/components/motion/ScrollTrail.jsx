'use client'
import { useEffect, useRef } from 'react'

// Signature device, part 2: the expedition trail. A dashed route runs down the left edge
// (desktop) or along the top (mobile) and fills in as you travel the page, with a compass
// head that turns as you go. Decorative only (aria-hidden); with JS off or reduced motion
// it simply is not shown, and nothing on the page depends on it.
export default function ScrollTrail() {
  const ref = useRef(null)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    el.dataset.on = '1'
    let raf = 0
    const update = () => {
      raf = 0
      const max = document.documentElement.scrollHeight - window.innerHeight
      const p = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0
      el.style.setProperty('--p', p.toFixed(4))
    }
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(update) }
    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      if (raf) cancelAnimationFrame(raf)
    }
  }, [])
  return (
    <div ref={ref} className="ut-trail" aria-hidden="true">
      <div className="ut-trail-track" />
      <div className="ut-trail-fill" />
      <div className="ut-trail-head">
        <svg viewBox="-12 -12 24 24" width="22" height="22">
          <circle r="10" fill="#0a0b0e" stroke="rgba(245,158,11,0.7)" strokeWidth="1.5" />
          <path d="M0 -7 L3 0 L0 7 L-3 0 Z" fill="#f59e0b" />
        </svg>
      </div>
    </div>
  )
}
