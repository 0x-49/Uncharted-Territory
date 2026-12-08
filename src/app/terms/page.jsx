import LegalPage, { LegalSection } from '@/components/legal/LegalPage'

const URL = 'https://joinunchartedterritory.com/terms'
const TITLE = 'Terms of Use | JoinUnchartedTerritory (independent guide)'
const DESC = 'Terms of use for joinunchartedterritory.com, an independent review of Uncharted Territory published by Software Automated Ltd. Information only, not financial advice.'

export const metadata = {
  title: TITLE,
  description: DESC,
  alternates: { canonical: URL },
  openGraph: { title: TITLE, description: DESC, url: URL, siteName: 'JoinUnchartedTerritory (independent guide)', type: 'website' },
}

export default function Terms() {
  return (
    <LegalPage
      kicker="Legal / Terms"
      title="Terms of use"
      lede="The rules for using joinunchartedterritory.com. Effective 8 December 2026. By using the site you agree to these terms."
    >
      <LegalSection n={1} title="Who publishes this site">
        <p>
          joinunchartedterritory.com (the site) is an independent guide published by Software Automated Ltd (we, us). It is not run by,
          endorsed by or affiliated with Uncharted Territory or Whop. Our <a href="/privacy">privacy policy</a> explains how we handle data.
        </p>
      </LegalSection>
      <LegalSection n={2} title="Information only, not financial advice">
        <p>
          Everything on the site is general information and opinion about a third party product, the Uncharted Territory trading community.
          Nothing on the site is financial, investment, tax or legal advice, and nothing is a recommendation to buy or sell any security or
          option.
        </p>
        <p>
          Trading stocks and options carries a substantial risk of loss. You are solely responsible for your own trading decisions. Never
          trade with money you cannot afford to lose.
        </p>
      </LegalSection>
      <LegalSection n={3} title="Accuracy of information">
        <p>
          We take facts such as prices, plans, ratings and billing terms from the public Whop listing. Sellers can change these at any time.
          Claims made by the seller about itself have not been independently verified. Always confirm the current price and terms on Whop
          before you pay. We do not guarantee that the site is complete, current or error free.
        </p>
      </LegalSection>
      <LegalSection n={4} title="Third party products and affiliate links">
        <p>
          Uncharted Territory is sold and operated by a third party through Whop. We do not sell it, run it, deliver it or handle its billing,
          cancellations or refunds. Any purchase is a contract between you and the seller, under Whop&apos;s terms.
        </p>
        <p>
          Links to Whop on this site are affiliate links, which means we may earn a commission if you buy through them, at no extra cost to
          you. Links to external sites are provided for convenience; we are not responsible for their content or practices.
        </p>
      </LegalSection>
      <LegalSection n={5} title="Intellectual property">
        <p>
          The text, layout and original graphics of the site belong to Software Automated Ltd. You may quote short extracts with a link back
          to the source page. Uncharted Territory names and logos belong to their owners and are shown only to identify the product being
          reviewed. Whop is a trademark of its owner.
        </p>
      </LegalSection>
      <LegalSection n={6} title="Acceptable use">
        <p>
          Do not use the site in any way that breaks the law, attempts to gain unauthorised access to our systems, disrupts the site for other
          users, or scrapes it at a volume that degrades service. Reasonable automated access by search engines and AI assistants is welcome
          and governed by our robots.txt file.
        </p>
      </LegalSection>
      <LegalSection n={7} title="Limitation of liability">
        <p>
          To the fullest extent the law allows, we are not liable for any loss or damage arising from your use of the site or reliance on its
          content, including trading losses, lost profits, or the cost of any third party membership. Nothing in these terms limits liability
          that cannot be limited by law, such as liability for fraud or for death or personal injury caused by negligence.
        </p>
      </LegalSection>
      <LegalSection n={8} title="Changes, law and contact">
        <p>
          We may update these terms and will show the new effective date at the top of this page. These terms are governed by the laws of
          England and Wales, unless the law of your country of residence gives you protections that cannot be excluded. Questions about these
          terms can be sent to Software Automated Ltd, publisher of joinunchartedterritory.com.
        </p>
      </LegalSection>
    </LegalPage>
  )
}
