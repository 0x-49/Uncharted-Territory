import CountUp from '@/components/motion/CountUp'
import TrackedLink from '@/components/motion/TrackedLink'
import { AFFILIATE_LINK } from '@/constants'
import { RATING, PLANS, CHECKED_ON } from '@/data/whop-facts'

// Count-ups land only on figures read off the live Whop listing (see data/whop-facts.js).
const stats = [
  { value: RATING.average, decimals: 2, label: 'Average rating on Whop' },
  { value: RATING.ratings, label: 'Ratings on Whop' },
  { value: RATING.written, label: 'Written reviews, all on this site' },
  { value: PLANS[0].price, decimals: 2, prefix: '$', label: 'Every 28 days' },
]

export default function Community() {
  return (
    <section id="community" className="py-20 md:py-24 relative overflow-hidden border-t border-white/5">
      <div className="relative z-10 max-w-5xl mx-auto px-5 sm:px-6 text-center">
        <p className="font-mono text-xs text-ut-amber tracking-widest uppercase mb-3">By the numbers · Whop listing, {CHECKED_ON}</p>
        <h2 className="font-display text-4xl md:text-5xl text-white mb-10">THE TERRITORY, MEASURED</h2>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-10">
          {stats.map((s) => (
            <div key={s.label} className="rounded-3xl border border-white/10 bg-white/[0.02] px-4 py-6">
              <p className="font-display text-4xl md:text-5xl text-ut-amber leading-none mb-2">
                <CountUp value={s.value} decimals={s.decimals || 0} prefix={s.prefix || ''} />
              </p>
              <p className="text-[11px] text-white/55 uppercase tracking-widest">{s.label}</p>
            </div>
          ))}
        </div>

        <TrackedLink
          href={AFFILIATE_LINK}
          event="community_cta"
          className="inline-flex items-center gap-2 px-8 py-4 bg-ut-amber text-black font-bold rounded-2xl hover:shadow-[0_0_40px_rgba(245,158,11,0.4)] transition-shadow"
        >
          Join Uncharted Territory
        </TrackedLink>
      </div>
    </section>
  )
}
