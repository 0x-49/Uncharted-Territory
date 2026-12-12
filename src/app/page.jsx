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
import FAQ from '@/components/sections/FAQ'
import Community from '@/components/sections/Community'
import FinalCTA from '@/components/sections/FinalCTA'
import InlineCTA from '@/components/sections/InlineCTA'

export default function Home() {
  return (
    <ErrorBoundary>
      <Navigation />
      <section aria-label="Availability update" style={{background:"#f59e0b",color:"#111827",padding:"14px 20px",textAlign:"center",fontWeight:700,lineHeight:1.5}}>Update, 12 December 2026: the Uncharted Territory product page on Whop returns 404, so it is unavailable to buy through this site. Buttons below now go to a clearly labelled alternative, Stock Levels University, at $200 per month on Whop. It is a different trading product, not Uncharted Territory.</section>
      <main>
        <Hero />
        <Ticker />
        <PainSection />
        {/* Mid-funnel CTA #1 after pain, before features. Reader feels the pain, gets shown a way out. */}
        <InlineCTA
          variant="subtle"
          eyebrow="If any of this hits home"
          title="See what daily live trading actually looks like."
          subtitle="Alternative: Stock Levels University, $200 per month on Whop"
          ctaText="See alternative: Stock Levels University →"
        />
        <Features />
        <LivePlatform />
        <Team />
        {/* Mid-funnel CTA #2 after meeting the traders, before schedule. Trust peak. */}
        <InlineCTA
          variant="amber"
          eyebrow="Trade alongside the team"
          title="Get the daily 7:30 AM Zoom in your calendar."
          subtitle="Alternative: Stock Levels University, $200 per month on Whop"
          ctaText="See alternative: Stock Levels University →"
        />
        <Schedule />
        <Testimonials />
        {/* Mid-funnel CTA #3 peak social-proof moment, strike while iron is hot. */}
        <InlineCTA
          variant="subtle"
          eyebrow="Verified by 162 reviews"
          title="Uncharted Territory is unavailable on Whop. Compare the alternative."
          subtitle="Alternative: Stock Levels University, $200 per month on Whop"
          ctaText="See alternative: Stock Levels University →"
        />
        <TrustBadges />
        <Pricing />
        <FAQ />
        <Community />
        <FinalCTA />
      
{/* wave-d-interlink: contextual comparison links, in-body only */}
<section aria-label="Comparison guides" style={{maxWidth:"760px",margin:"0 auto",padding:"48px 24px"}}>
<h2 style={{fontSize:"clamp(24px,4vw,36px)",lineHeight:1.15,margin:"0 0 18px"}}>Before you choose Uncharted Territory, check these comparisons</h2>
<p style={{margin:"0 0 14px",lineHeight:1.65}}>If this one is not quite the right shape for you, <a href="https://joinstockhours.com/" style={{textDecoration:"underline",textUnderlineOffset:"3px"}}>Stock Hours, reviewed as a stock trading alternative</a> is the next comparison we would make.</p>
</section>
</main>
      <Footer />
    </ErrorBoundary>
  )
}