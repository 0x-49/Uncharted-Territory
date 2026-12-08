import { ErrorBoundary } from '@/components/ErrorBoundary'
import Navigation from '@/components/layout/Navigation'
import Footer from '@/components/layout/Footer'
import Hero from '@/components/sections/Hero'
import Ticker from '@/components/sections/Ticker'
import PainSection from '@/components/sections/PainSection'
import Features from '@/components/sections/Features'
import LivePlatform from '@/components/sections/LivePlatform'
import Team from '@/components/sections/Team'
import Schedule from '@/components/sections/Schedule'
import Testimonials from '@/components/sections/Testimonials'
import TrustBadges from '@/components/sections/TrustBadges'
import Pricing from '@/components/sections/Pricing'
import FAQ, { faqs } from '@/components/sections/FAQ'
import ScrollTrail from '@/components/motion/ScrollTrail'
import { PLANS, RATING } from '@/data/whop-facts'
import { AFFILIATE_LINK } from '@/constants'
import Community from '@/components/sections/Community'
import FinalCTA from '@/components/sections/FinalCTA'
import InlineCTA from '@/components/sections/InlineCTA'

const URL = 'https://joinunchartedterritory.com/'

// Homepage schema: WebPage + BreadcrumbList + FAQPage (mirrors the visible FAQ) + Product
// with one Offer per Whop plan. Deliberately NO AggregateRating or Review: the 4.93 score
// is collected by Whop, not by this site.
const homeSchema = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebPage',
      '@id': `${URL}#webpage`,
      url: URL,
      name: 'Uncharted Territory Trading Community: An Independent Review',
      isPartOf: { '@id': `${URL}#website` },
      about: { '@id': `${URL}#subject` },
      dateModified: '2026-12-08',
    },
    {
      '@type': 'BreadcrumbList',
      itemListElement: [{ '@type': 'ListItem', position: 1, name: 'Home', item: URL }],
    },
    {
      '@type': 'Product',
      '@id': `${URL}#product`,
      name: 'Uncharted Territory: Live Trading Room',
      description: 'Live trading room on Whop: a 9 AM ET Zoom every market morning, live options flow and news, trade ideas and alerts, Sunday Scans and recorded workshops.',
      brand: { '@id': `${URL}#subject` },
      offers: PLANS.map((p) => ({
        '@type': 'Offer',
        name: p.name,
        price: p.price.toFixed(2),
        priceCurrency: 'USD',
        url: AFFILIATE_LINK,
        availability: 'https://schema.org/InStock',
      })),
    },
    {
      '@type': 'FAQPage',
      mainEntity: faqs.map((f) => ({ '@type': 'Question', name: f.question, acceptedAnswer: { '@type': 'Answer', text: f.answer } })),
    },
  ],
}

export default function Home() {
  return (
    <ErrorBoundary>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(homeSchema) }} />
      <ScrollTrail />
      <Navigation />
      <main>
        <Hero />
        <Ticker />
        <PainSection />
        {/* Mid-funnel CTA #1 — after pain, before features. Reader feels the pain, gets shown a way out. */}
        <InlineCTA
          variant="subtle"
          eyebrow="If any of this hits home"
          title="See what daily live trading actually looks like."
          subtitle="Recorded sessions, live options flow and a free 1-on-1 onboarding call"
          ctaText="See the Platform →"
        />
        <Features />
        <LivePlatform />
        <Team />
        {/* Mid-funnel CTA #2 — after meeting the traders, before schedule. Trust peak. */}
        <InlineCTA
          variant="amber"
          eyebrow="Trade alongside the team"
          title="Get the 9 AM ET Zoom in your calendar."
          subtitle="$89.99 every 28 days or $899 a year · cancel anytime via Whop"
          ctaText="Join Uncharted Territory →"
        />
        <Schedule />
        <Testimonials />
        {/* Mid-funnel CTA #3 — peak social-proof moment, strike while iron is hot. */}
        <InlineCTA
          variant="subtle"
          eyebrow="162 written reviews on Whop"
          title="Same room. Same Zoom. Every market morning."
          subtitle="No free trial and no refunds, so read the reviews first"
          ctaText="See the plans on Whop →"
        />
        <TrustBadges />
        <Pricing />
        <FAQ />
        <Community />
        <FinalCTA />
      </main>
      <Footer />
    </ErrorBoundary>
  )
}