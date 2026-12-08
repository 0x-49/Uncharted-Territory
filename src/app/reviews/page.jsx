import Navigation from '@/components/layout/Navigation'
import Footer from '@/components/layout/Footer'
import { REVIEWS, formatDate } from '@/data/reviews'
import { RATING, CHECKED_ON } from '@/data/whop-facts'
import { AFFILIATE_LINK } from '@/constants'

const URL = 'https://joinunchartedterritory.com/reviews'
const TITLE = `Uncharted Territory Reviews: All ${REVIEWS.length} Written Whop Reviews, Verbatim`
const DESC = `Every written review of the Uncharted Territory live trading room on Whop, copied word for word with name, stars and date. ${RATING.average} from ${RATING.ratings} ratings, checked ${CHECKED_ON}.`

export const metadata = {
  title: TITLE,
  description: DESC,
  alternates: { canonical: URL },
  openGraph: { title: TITLE, description: DESC, url: URL, siteName: 'JoinUnchartedTerritory (independent guide)', type: 'website' },
}

// WebPage + BreadcrumbList only. No Review or AggregateRating markup: the ratings are
// collected by Whop, not by this site.
const schema = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebPage',
      '@id': `${URL}#webpage`,
      url: URL,
      name: TITLE,
      description: DESC,
      isPartOf: { '@id': 'https://joinunchartedterritory.com/#website' },
      about: { '@id': 'https://joinunchartedterritory.com/#subject' },
      dateModified: '2026-12-08',
    },
    {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://joinunchartedterritory.com/' },
        { '@type': 'ListItem', position: 2, name: 'Reviews', item: URL },
      ],
    },
  ],
}

function Stars({ n }) {
  return (
    <span className="text-sm tracking-wider" aria-label={`${n} out of 5 stars`}>
      <span className="text-ut-amber">{'★'.repeat(n)}</span><span className="text-white/15">{'★'.repeat(5 - n)}</span>
    </span>
  )
}

export default function ReviewsPage() {
  const counts = [5, 4, 1].map((s) => ({ s, n: REVIEWS.filter((r) => r.stars === s).length }))
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <Navigation />
      <main className="max-w-6xl mx-auto px-5 sm:px-6 py-14 md:py-20">
        <nav aria-label="Breadcrumb" className="font-mono text-xs text-white/45 mb-6"><a href="/" className="hover:text-white">Home</a> / Reviews</nav>
        <p className="font-mono text-xs text-ut-amber tracking-widest uppercase mb-3">The reviews wall</p>
        <h1 className="font-display text-5xl md:text-7xl text-white leading-[0.95] mb-5">UNCHARTED TERRITORY REVIEWS</h1>
        <p className="text-white/65 max-w-2xl leading-relaxed mb-4">
          All {REVIEWS.length} written reviews on the Uncharted Territory: Live Trading Room listing on Whop, copied word for word,
          spelling included, with each reviewer&rsquo;s display name, star rating and the date Whop shows. Nothing is edited or left out.
          Whop shows {RATING.average} from {RATING.ratings} ratings ({RATING.fiveStar} five-star, {RATING.fourStar} four-star, {RATING.oneStar} one-star);
          some ratings have no written text. Checked {CHECKED_ON}.
        </p>
        <p className="text-white/50 text-sm mb-10">
          Written reviews by score: {counts.map((c) => `${c.n} at ${c.s} stars`).join(', ')}. Any results members mention are self-reported and unaudited.
        </p>

        <ol className="columns-1 md:columns-2 lg:columns-3 gap-4 [column-fill:_balance]">
          {REVIEWS.map((r) => (
            <li key={r.id} className="break-inside-avoid mb-4 rounded-3xl border border-white/10 bg-white/[0.025] p-6">
              <div className="flex items-center justify-between gap-3 mb-3">
                <Stars n={r.stars} />
                <time dateTime={r.date} className="font-mono text-[11px] text-white/50">{formatDate(r.date)}</time>
              </div>
              <blockquote className="text-sm text-white/75 leading-relaxed whitespace-pre-line">{r.text}</blockquote>
              <p className="mt-4 text-sm"><span className="text-white font-medium">{r.name}</span> <span className="text-white/45">@{r.username}</span></p>
            </li>
          ))}
        </ol>

        <div className="mt-12 rounded-3xl border border-ut-amber/30 bg-ut-amber/[0.06] p-7 text-center">
          <p className="font-display text-3xl text-white mb-2">SEEN ENOUGH?</p>
          <p className="text-white/60 text-sm mb-5">$89.99 every 28 days or $899 a year. No free trial, no refunds.</p>
          <a href={AFFILIATE_LINK} target="_blank" rel="noopener noreferrer sponsored" className="inline-flex px-8 py-4 rounded-2xl bg-ut-amber text-black font-bold">Join Uncharted Territory on Whop</a>
        </div>
      </main>
      <Footer />
    </>
  )
}
