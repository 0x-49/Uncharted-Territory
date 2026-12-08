import LegalPage, { LegalSection } from '@/components/legal/LegalPage'

const URL = 'https://joinunchartedterritory.com/privacy'
const TITLE = 'Privacy and Cookie Policy | JoinUnchartedTerritory (independent guide)'
const DESC = 'Privacy and cookie policy for joinunchartedterritory.com, published by Software Automated Ltd: hosting logs, your cookie choice, affiliate links to Whop and your rights.'

export const metadata = {
  title: TITLE,
  description: DESC,
  alternates: { canonical: URL },
  openGraph: { title: TITLE, description: DESC, url: URL, siteName: 'JoinUnchartedTerritory (independent guide)', type: 'website' },
}

export default function Privacy() {
  return (
    <LegalPage
      kicker="Legal / Privacy"
      title="Privacy and cookie policy"
      lede="How joinunchartedterritory.com handles information. Effective 8 December 2026. Short version: no accounts, no forms, no ad tracking, and we never sell data."
    >
      <LegalSection n={1} title="Who we are">
        <p>
          joinunchartedterritory.com (the site) is an independent review website published by Software Automated Ltd (we, us). We are the
          data controller for the limited information processed when you use the site. The site is not operated by Uncharted Territory or
          by Whop.
        </p>
      </LegalSection>
      <LegalSection n={2} title="What we collect">
        <p>
          The site has no user accounts, no sign up, no comment system, no newsletter and no contact form. We do not ask for your name, email
          address or payment details.
        </p>
        <p>
          <strong>Server and hosting logs.</strong> The servers and content delivery network that host the site automatically record
          technical request data: IP address, browser and device type, the page requested, the referring page, and the date and time. These
          logs are used to deliver pages, keep the site secure and diagnose errors. They are kept for a limited period set by our hosting
          provider and are not used to build profiles of individuals.
        </p>
      </LegalSection>
      <LegalSection n={3} title="Cookies and your choice">
        <p>
          The site does not set advertising cookies. When you first visit, a small banner at the bottom of the screen asks whether you accept
          or reject optional cookies. Your answer is stored in your browser&apos;s local storage under the key ut-cookie-consent so the banner
          does not keep reappearing. It contains only the word accepted or rejected and the date of your choice, and it never leaves your
          device.
        </p>
        <p>
          If you reject, no optional cookies or analytics are loaded. If we add privacy friendly analytics in future, they will only load
          after you accept, and we will update this policy first. To change your mind, clear this site&apos;s data in your browser settings
          and the banner will ask again.
        </p>
      </LegalSection>
      <LegalSection n={4} title="Affiliate links and Whop">
        <p>
          Buttons that point to Uncharted Territory link to Whop with an affiliate code attached. When you click one, you leave this site and
          arrive on whop.com. From that moment Whop&apos;s own privacy policy and terms apply, including any cookies Whop sets.
        </p>
        <p>
          Whop may record that your visit came from our affiliate code so it can attribute a commission to us. We do not receive your name,
          email, payment details or Discord identity from Whop. Links to X and Substack take you to those platforms, whose own privacy
          policies apply.
        </p>
      </LegalSection>
      <LegalSection n={5} title="Fonts and third party requests">
        <p>
          Fonts are bundled with the site at build time and served from the site&apos;s own domain, so loading a page does not send your IP
          address to a font provider.
        </p>
      </LegalSection>
      <LegalSection n={6} title="Legal basis and sharing">
        <p>
          We process server log data on the basis of our legitimate interest in running a secure, working website. We share it only with the
          hosting providers that process it for us, or where the law requires it. We do not sell or rent personal data to anyone.
        </p>
      </LegalSection>
      <LegalSection n={7} title="Your rights">
        <p>
          Depending on where you live, including the UK and EU under GDPR, you may have the right to access, correct or delete personal data
          about you, to object to or restrict processing, and to complain to a data protection authority such as the UK Information
          Commissioner&apos;s Office.
        </p>
      </LegalSection>
      <LegalSection n={8} title="Children, changes and contact">
        <p>
          The site discusses trading and is intended for adults. We do not knowingly collect information from anyone under 18. We will update
          this page if our practices change and show the new effective date at the top. Privacy requests can be sent to Software Automated
          Ltd, publisher of joinunchartedterritory.com. Our <a href="/terms">terms of use</a> also apply.
        </p>
      </LegalSection>
    </LegalPage>
  )
}
