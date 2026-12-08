'use client'
import { useRef } from 'react'
import { formatDate } from '@/data/reviews'

function Stars({ n }) {
  return (
    <span className="inline-flex gap-0.5" aria-label={`${n} out of 5 stars`}>
      {[0, 1, 2, 3, 4].map((i) => (
        <svg key={i} className={`w-3.5 h-3.5 ${i < n ? 'text-ut-amber' : 'text-white/15'}`} fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
          <path d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z" />
        </svg>
      ))}
    </span>
  )
}

// Native scroll-snap carousel: swipe on touch, trackpad or the arrow buttons. With JS off
// it is still a horizontally scrollable list, so every card stays readable.
export default function ReviewCarousel({ reviews }) {
  const track = useRef(null)
  const go = (dir) => {
    const el = track.current
    if (!el) return
    const card = el.querySelector('article')
    const step = card ? card.getBoundingClientRect().width + 16 : el.clientWidth * 0.8
    el.scrollBy({ left: dir * step, behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' })
  }
  return (
    <div className="relative">
      <div className="flex justify-end gap-2 mb-4">
        <button type="button" onClick={() => go(-1)} aria-label="Previous reviews" className="w-11 h-11 rounded-full border border-white/15 text-white/80 hover:border-ut-amber/60 hover:text-ut-amber transition-colors">&larr;</button>
        <button type="button" onClick={() => go(1)} aria-label="Next reviews" className="w-11 h-11 rounded-full border border-white/15 text-white/80 hover:border-ut-amber/60 hover:text-ut-amber transition-colors">&rarr;</button>
      </div>
      <div ref={track} className="ut-carousel flex gap-4 overflow-x-auto pb-4 -mx-5 px-5 sm:mx-0 sm:px-0" tabIndex={0} aria-label="Member reviews from Whop, swipe for more">
        {reviews.map((r) => (
          <article key={r.id} className="shrink-0 w-[84%] sm:w-[48%] lg:w-[32%] rounded-3xl border border-white/10 bg-white/[0.025] p-6 flex flex-col">
            <div className="flex items-center justify-between gap-3 mb-3">
              <Stars n={r.stars} />
              <time dateTime={r.date} className="font-mono text-[11px] text-white/50">{formatDate(r.date)}</time>
            </div>
            <blockquote className="text-sm text-white/75 leading-relaxed line-clamp-[8] whitespace-pre-line flex-1">{r.text}</blockquote>
            <p className="mt-4 text-sm"><span className="text-white font-medium">{r.name}</span> <span className="text-white/45">@{r.username}</span></p>
          </article>
        ))}
      </div>
    </div>
  )
}
