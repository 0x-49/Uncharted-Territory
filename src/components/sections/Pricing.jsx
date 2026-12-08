'use client'
import { useRevealOnScroll } from '@/hooks/useRevealOnScroll'
import { AFFILIATE_LINK } from '@/constants'
import { PLANS, BILLING, INCLUDED, CHECKED_ON } from '@/data/whop-facts'
import { trackAffiliate } from '@/hooks/useTrackClick'

// Every paid plan Uncharted Territory sells on Whop, with the listing price. Both plans
// are options of the one Whop product, so both buttons use the panel product link.
export default function Pricing() {
  const sectionRef = useRevealOnScroll()

  return (
    <section id="pricing" ref={sectionRef} className="py-20 md:py-28 relative border-t border-white/5">
      <div className="absolute inset-0 grid-bg opacity-10" aria-hidden="true" />

      <div className="relative z-10 max-w-5xl mx-auto px-5 sm:px-6">
        <div className="text-center mb-12 reveal">
          <p className="font-mono text-xs text-ut-amber tracking-widest uppercase mb-3">Pricing · checked {CHECKED_ON}</p>
          <h2 className="font-display text-4xl md:text-6xl text-white mb-3">TWO WAYS TO PAY. SAME ROOM.</h2>
          <p className="text-white/60 text-base max-w-xl mx-auto">
            Uncharted Territory: Live Trading Room is one product on Whop with two billing plans. Both unlock the same Zoom, channels and workshops.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-5 mb-10">
          {PLANS.map((plan, i) => (
            <article
              key={plan.id}
              className={`reveal relative rounded-3xl p-7 md:p-8 border ${i === 0 ? 'border-ut-amber/40 bg-gradient-to-br from-ut-amber/[0.09] to-ut-deep' : 'border-white/12 bg-white/[0.025]'}`}
            >
              <div className="flex items-center justify-between mb-5">
                <h3 className="font-display text-2xl tracking-wider text-white">{plan.name}</h3>
                <span className={`font-mono text-[10px] tracking-widest uppercase px-2.5 py-1 rounded-full border ${i === 0 ? 'border-ut-amber/40 text-ut-amber' : 'border-emerald-400/30 text-emerald-300'}`}>
                  {i === 0 ? 'Most flexible' : 'Lowest yearly cost'}
                </span>
              </div>
              <p className="flex items-baseline gap-2 mb-2">
                <span className="font-display text-6xl md:text-7xl text-amber-grad leading-none">{plan.priceLabel}</span>
                <span className="font-mono text-sm text-white/60">{plan.period}</span>
              </p>
              <p className="text-sm text-white/60 leading-relaxed mb-7 min-h-[3rem]">{plan.note}</p>
              <a
                href={AFFILIATE_LINK}
                target="_blank"
                rel="noopener noreferrer sponsored"
                onClick={trackAffiliate(`pricing_${plan.id}`)}
                className={`block w-full py-4 rounded-2xl font-bold text-center transition-all ${i === 0 ? 'bg-ut-amber text-black hover:shadow-[0_0_30px_rgba(245,158,11,0.4)]' : 'bg-white text-black hover:bg-white/90'}`}
              >
                Choose the {plan.name.toLowerCase()} on Whop
              </a>
            </article>
          ))}
        </div>

        <div className="reveal grid md:grid-cols-[1.4fr_1fr] gap-5">
          <div className="rounded-3xl border border-white/10 bg-white/[0.02] p-6 md:p-7">
            <h3 className="font-display text-xl tracking-wider text-white mb-4">WHAT EITHER PLAN INCLUDES</h3>
            <ul className="grid sm:grid-cols-2 gap-x-5 gap-y-3">
              {INCLUDED.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-sm text-white/75">
                  <svg className="w-4 h-4 mt-0.5 text-emerald-400 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3} aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                  </svg>
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-3xl border border-white/10 bg-white/[0.02] p-6 md:p-7">
            <h3 className="font-display text-xl tracking-wider text-white mb-4">BILLING, IN PLAIN WORDS</h3>
            <dl className="space-y-3 text-sm">
              <div><dt className="text-white/45 font-mono text-[11px] uppercase tracking-widest">Trial</dt><dd className="text-white/80">{BILLING.trial}</dd></div>
              <div><dt className="text-white/45 font-mono text-[11px] uppercase tracking-widest">Refunds</dt><dd className="text-white/80">{BILLING.refunds}</dd></div>
              <div><dt className="text-white/45 font-mono text-[11px] uppercase tracking-widest">Cancelling</dt><dd className="text-white/80">{BILLING.cancel}</dd></div>
            </dl>
            <p className="text-xs text-white/45 mt-5">Source: the Uncharted Territory listing on Whop, {CHECKED_ON}. Prices can change; Whop shows the final price at checkout.</p>
          </div>
        </div>
      </div>
    </section>
  )
}
