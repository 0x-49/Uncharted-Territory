import { REVIEWS } from '@/data/reviews'
import { RATING, CHECKED_ON } from '@/data/whop-facts'
import ReviewCarousel from '@/components/motion/ReviewCarousel'
import CountUp from '@/components/motion/CountUp'

const DIST = [
  { stars: 5, n: RATING.fiveStar },
  { stars: 4, n: RATING.fourStar },
  { stars: 3, n: 0 },
  { stars: 2, n: 0 },
  { stars: 1, n: RATING.oneStar },
]

// Homepage excerpt of the reviews wall: the 12 most recent written Whop reviews, verbatim,
// critical ones included. The full wall of all written reviews lives on /reviews.
export default function Testimonials() {
  const latest = REVIEWS.slice(0, 12)
  return (
    <section id="reviews" className="py-20 md:py-28 border-b border-white/5">
      <div className="max-w-6xl mx-auto px-5 sm:px-6">
        <div className="grid lg:grid-cols-[1fr_1.1fr] gap-10 items-end mb-10">
          <div>
            <p className="font-mono text-xs text-ut-amber tracking-widest uppercase mb-3">Whop reviews, verbatim</p>
            <h2 className="font-display text-4xl md:text-6xl text-white tracking-wide leading-[0.95]">WHAT MEMBERS WROTE</h2>
            <p className="text-white/60 text-sm mt-4 max-w-md">
              Copied word for word from the Uncharted Territory listing on Whop, with the reviewer&rsquo;s name, stars and date.
              Newest first, low scores included. Checked {CHECKED_ON}.
            </p>
          </div>
          <div className="rounded-3xl border border-white/10 bg-white/[0.02] p-6 grid grid-cols-[auto_1fr] gap-6 items-center">
            <div className="text-center">
              <div className="font-display text-6xl text-amber-grad leading-none"><CountUp value={RATING.average} decimals={2} /></div>
              <div className="font-mono text-[11px] text-white/55 mt-2"><CountUp value={RATING.ratings} /> ratings</div>
            </div>
            <ul className="space-y-1.5" aria-label="Rating distribution on Whop">
              {DIST.map((d) => (
                <li key={d.stars} className="grid grid-cols-[1.5rem_1fr_2.25rem] items-center gap-2 font-mono text-[11px] text-white/60">
                  <span>{d.stars}★</span>
                  <span className="h-1.5 rounded-full bg-white/10 overflow-hidden"><span className="block h-full bg-ut-amber rounded-full" style={{ width: `${(d.n / RATING.ratings) * 100}%` }} /></span>
                  <span className="text-right">{d.n}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <ReviewCarousel reviews={latest} />

        <div className="mt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-sm">
          <p className="text-white/50 text-xs">Whop shows a {RATING.average} average; ratings are collected by Whop, not by this site.</p>
          <a href="/reviews" className="inline-flex items-center gap-2 text-ut-amber hover:text-ut-amberl font-medium">
            Read all {RATING.written} written reviews in full &rarr;
          </a>
        </div>
      </div>
    </section>
  )
}
