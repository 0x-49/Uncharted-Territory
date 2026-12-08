import Navigation from '@/components/layout/Navigation'
import Footer from '@/components/layout/Footer'

export function LegalSection({ n, title, children }) {
  return (
    <section className="py-8 border-t border-white/5">
      <div className="font-mono text-xs text-ut-amber tracking-widest mb-2">{String(n).padStart(2, '0')}</div>
      <h2 className="font-display text-2xl md:text-3xl text-white tracking-wide mb-4">{title}</h2>
      <div className="space-y-4 text-white/70 text-[15px] leading-relaxed [&_a]:text-ut-amber [&_a]:underline">{children}</div>
    </section>
  )
}

export default function LegalPage({ kicker, title, lede, children }) {
  return (
    <>
      <Navigation />
      <main className="max-w-3xl mx-auto px-6 py-16 md:py-24">
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-ut-amber/10 border border-ut-amber/20 mb-6">
          <span className="font-mono text-xs text-ut-amber tracking-widest uppercase">{kicker}</span>
        </div>
        <h1 className="font-display text-5xl md:text-6xl text-white tracking-wide mb-4">{title}</h1>
        <p className="text-white/60 text-base leading-relaxed mb-10">{lede}</p>
        {children}
      </main>
      <Footer />
    </>
  )
}
