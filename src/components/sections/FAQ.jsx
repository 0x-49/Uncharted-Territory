// Answers use only what the Whop listing states (checked 8 Dec 2026) or clearly labelled opinion.
// Exported so the homepage FAQPage schema mirrors the visible questions exactly.
export const faqs = [
  {
    question: 'What is included in the Uncharted Territory membership?',
    answer: 'Per the Whop listing: a live Zoom at 9 AM ET every market morning where co-founders Patrick (TSDR) and Bracco lay out the game plan and trade the open on screen share; every session recorded with a same-day recap; live options flow and news all day; trade ideas and alerts from Manrav and Jersace in their own channels; swing ideas and workshops from Elite Swing Traders; Sunday Scans; years of recorded workshops; and a free 1-on-1 onboarding call.',
  },
  {
    question: 'How much does Uncharted Territory cost?',
    answer: 'Two plans on Whop: $89.99 every 28 days (4 weeks, not a calendar month) or $899 a year. Thirteen 28-day renewals come to $1,169.87, so the annual plan is $270.87 cheaper over a year by our arithmetic. Prices checked on 8 December 2026.',
  },
  {
    question: 'Is there a free trial or a refund?',
    answer: 'No. The Whop listing says there is no free trial and no refunds. You can cancel anytime in your Whop account before the next charge and keep access until the paid period ends. That is why we republish every written review on this site: read them before you pay.',
  },
  {
    question: 'Is Uncharted Territory legit?',
    answer: 'It is a real, paid community sold through Whop, with 200 ratings averaging 4.93 out of 5 (194 five-star, 3 four-star, 3 one-star) as of 8 December 2026. We republish all 162 written reviews verbatim, including the critical ones, so you can judge for yourself.',
  },
  {
    question: 'What time is the live session, and what if I cannot watch?',
    answer: 'The Zoom starts at 9 AM ET, half an hour before the 9:30 open, every market day. Every session is recorded, with a recap the same day.',
  },
  {
    question: 'Who are the traders?',
    answer: 'Patrick (TSDR) and Bracco run the morning Zoom. Elite Swing Traders posts swing ideas and runs the educational workshops. Alex Jones and a team of three contributors run the options flow feed. Manrav and Jersace post ideas and alerts, each in their own channel.',
  },
  {
    question: 'Do I need experience to join?',
    answer: "The listing says new traders are welcome: you watch experienced traders plan the day and manage trades, start with one or two traders whose style fits you, and get a free 1-on-1 call to get set up. One member, Travis J, wrote on Whop: 'What it’s not is an alert service. If that’s what you’re looking for, don’t bother.'",
  },
  {
    question: 'Can I cancel anytime?',
    answer: 'Yes. Cancel in your Whop account before your next charge and you will not be charged again. You keep access until the end of the period you paid for.',
  },
]

export default function FAQ() {
  return (
    <section id="faq" className="py-20 md:py-28">
      <div className="max-w-2xl mx-auto px-6">
        <div className="text-center mb-12">
          <p className="font-mono text-xs text-ut-amber tracking-widest uppercase mb-3">Got Questions?</p>
          <h2 className="font-display text-4xl md:text-5xl text-white mb-3">
            FAQ
          </h2>
          <p className="text-white/50 text-sm">
            Everything you need to know before joining Uncharted Territory
          </p>
        </div>

        <div className="space-y-3">
          {faqs.map((faq, index) => (
            <details
              key={index}
              className="group border border-white/10 rounded-xl overflow-hidden bg-white/[0.02] hover:border-white/20 transition-colors"
            >
              <summary className="flex items-center justify-between px-5 py-4 cursor-pointer hover:bg-white/5 transition-colors [list-style:none] [&::-webkit-details-marker]:hidden">
                <span className="font-medium text-white text-sm pr-4">{faq.question}</span>
                <span className="flex-shrink-0 w-7 h-7 rounded-lg bg-ut-amber/15 border border-ut-amber/30 flex items-center justify-center transition-transform duration-200 group-open:rotate-180" aria-hidden="true">
                  <svg className="w-4 h-4 text-ut-amber" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                  </svg>
                </span>
              </summary>
              <div className="px-5 pb-4 border-t border-white/5">
                <p className="text-white/70 text-sm leading-relaxed pt-4">{faq.answer}</p>
              </div>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}
