import { AFFILIATE_LINK } from '@/constants'
import { CHECKED_ON, RATING, PLANS } from '@/data/whop-facts'
import RouteChart from '@/components/motion/RouteChart'
import TrackedLink from '@/components/motion/TrackedLink'

// Server-rendered hero: the headline is plain HTML with no reveal class, so it is fully
// visible in a static shot, with JS off and before any animation has run.
export default function Hero() {
  return (
    <section className="relative overflow-hidden border-b border-white/5">
      <div className="absolute inset-0 ut-hero-grid" aria-hidden="true" />
      <div className="hidden md:block absolute -top-40 right-[-10%] w-[640px] h-[640px] rounded-full bg-ut-amber/10 blur-[140px]" aria-hidden="true" />

      <div className="relative z-10 max-w-6xl mx-auto px-5 sm:px-6 pt-10 pb-14 md:pt-16 md:pb-20 grid lg:grid-cols-[1.05fr_0.95fr] gap-10 lg:gap-12 items-center">
        <div className="text-center lg:text-left">
          <p className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full border border-white/10 bg-white/[0.03] mb-6">
            <span className="relative flex h-2 w-2">
              <span className="ut-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
            </span>
            <span className="text-xs font-medium text-white/70 tracking-wide">Live every market morning<span className="hidden sm:inline"> with Patrick (TSDR) and Bracco</span></span>
          </p>

          <h1 className="font-display text-white leading-[0.92] tracking-tight mb-5">
            <span className="block text-[clamp(3.6rem,17vw,6.25rem)]">UNCHARTED</span>
            <span className="block text-[clamp(3.6rem,17vw,6.25rem)] text-amber-grad">TERRITORY</span>
            <span className="block font-sans text-[clamp(0.72rem,1.6vw,0.95rem)] font-semibold text-white/60 tracking-[0.3em] uppercase mt-4">
              Trading Community: An Independent Review
            </span>
          </h1>

          <p className="text-base md:text-lg text-white/65 max-w-xl mx-auto lg:mx-0 mb-6 leading-relaxed">
            A 9 AM ET Zoom every market day, live options flow and news, and traders who talk through every
            decision on screen. We read all {RATING.written} written Whop reviews so you can see what members actually say.
          </p>

          <ul className="flex flex-wrap justify-center lg:justify-start gap-2 mb-8" aria-label="Plans and billing">
            {PLANS.map((p) => (
              <li key={p.id} className="font-mono text-xs text-white/80 px-3 py-1.5 rounded-full border border-white/10 bg-white/[0.04]">
                {p.priceLabel} <span className="text-white/50">{p.period}</span>
              </li>
            ))}
            <li className="font-mono text-xs text-white/60 px-3 py-1.5 rounded-full border border-white/10">No free trial, no refunds</li>
          </ul>

          <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3 mb-7">
            <TrackedLink
              href={AFFILIATE_LINK}
              event="hero_cta"
              data-hero-cta
              className="group relative inline-flex items-center justify-center gap-2.5 w-full sm:w-auto px-8 py-4 rounded-2xl font-bold text-sm text-black bg-gradient-to-r from-ut-amber via-ut-amberl to-ut-amberd transition-shadow hover:shadow-[0_0_50px_rgba(245,158,11,0.45)]"
            >
              Join Uncharted Territory
              <svg className="w-4 h-4 transition-transform group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2} aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6" />
              </svg>
            </TrackedLink>
            <a
              href="#reviews"
              className="inline-flex items-center justify-center w-full sm:w-auto px-6 py-4 rounded-2xl font-medium text-sm text-white/75 border border-white/15 hover:border-white/35 hover:text-white transition-colors"
            >
              Read the member reviews
            </a>
          </div>

          <p className="text-xs text-white/60">
            <span className="text-ut-amber" aria-hidden="true">★★★★★</span>{' '}
            <span className="text-white/85 font-semibold">{RATING.average}</span> from {RATING.ratings} ratings on Whop, checked {CHECKED_ON}
          </p>
        </div>

        <RouteChart />
      </div>
    </section>
  )
}
