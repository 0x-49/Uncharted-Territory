import './globals.css'
import Script from 'next/script'
import BottomDock from '@/components/layout/BottomDock'
import { Bebas_Neue, DM_Sans, Fira_Code } from 'next/font/google'

// Paste your Google Analytics 4 Measurement ID here (format: G-XXXXXXXXXX)
// Get it free at analytics.google.com -> Admin -> Data Streams -> your stream -> Measurement ID
const GA_ID = 'G-XXXXXXXXXX' // <-- replace this with your actual ID

// JSON-LD schemas are hardcoded server-side constants, no user input, no XSS risk.
// dangerouslySetInnerHTML is the standard Next.js pattern for structured data injection.

const bebasNeue = Bebas_Neue({
  weight: '400',
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-bebas',
})

const dmSans = DM_Sans({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-dm-sans',
})

const firaCode = Fira_Code({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-fira-code',
})

export const metadata = {
  title: 'Uncharted Territory | Trading Community Review 2026',
  description: 'Independent review of Uncharted Territory: the 9 AM ET live Zoom, the traders, both plans ($89.99 every 28 days or $899 a year), no trial or refunds, and all 162 written Whop reviews verbatim.',
  keywords: [
    'Uncharted Territory trading',
    'trading discord community',
    'trading community review',
    'day trading discord',
    'swing trading community',
    'pre-market trading alerts',
    'live trading alerts discord',
    'Bracco trading',
    'TSDR trading',
    'best trading community 2026',
    'trading education discord',
    'Uncharted Territory review',
    'Uncharted Territory Whop',
  ],
  metadataBase: new URL('https://joinunchartedterritory.com'),
  alternates: {
    canonical: './',
  },
  openGraph: {
    title: 'Uncharted Territory Trading Community: An Independent Review',
    description: 'The 9 AM ET live Zoom, the traders, both Whop plans and every written member review, verbatim. 4.93 from 200 ratings on Whop (checked 8 Dec 2026).',
    url: './',
    siteName: 'JoinUnchartedTerritory (independent guide)',
    locale: 'en_GB',
    type: 'website',
    images: [
      {
        url: 'https://joinunchartedterritory.com/icon.avif',
        width: 256,
        height: 256,
        alt: 'Uncharted Territory logo'
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Uncharted Territory | Trading Community',
    description: 'The 9 AM ET live Zoom, both Whop plans and every written member review, verbatim.',
    images: ['https://joinunchartedterritory.com/icon.avif'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  icons: {
    icon: '/icon.avif',
  },
}

export default function RootLayout({ children }) {
  const schemas = [
    {
      // Independent affiliate guide (publisher identity lives on /terms and /privacy only). Uncharted Territory and its founders are the subject
      // (about), never this site's publisher/founder, and no ratings are claimed (Whop: don't represent yourself as the Seller).
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'WebSite',
          '@id': 'https://joinunchartedterritory.com/#website',
          url: 'https://joinunchartedterritory.com/',
          name: 'JoinUnchartedTerritory (independent guide)',
          description: 'Independent review of Uncharted Territory, a trading community on Whop. Not run by or affiliated with Uncharted Territory; links to Whop are affiliate links.',
          publisher: { '@id': 'https://joinunchartedterritory.com/#publisher' },
          about: { '@id': 'https://joinunchartedterritory.com/#subject' },
        },
        { '@type': 'Organization', '@id': 'https://joinunchartedterritory.com/#publisher', name: 'JoinUnchartedTerritory (independent guide)', url: 'https://joinunchartedterritory.com/' },
        {
          '@type': 'Organization',
          '@id': 'https://joinunchartedterritory.com/#subject',
          name: 'Uncharted Territory',
          description: 'Trading community run by Bracco and TSDR, sold on Whop. Subject of this independent review.',
          sameAs: ['https://x.com/TSDR_Trading', 'https://x.com/Braczyy'],
        },
      ],
    },
  ]

  return (
    <html lang="en-GB" className={`${bebasNeue.variable} ${dmSans.variable} ${firaCode.variable}`}>
      <head>
        <link rel="preconnect" href="https://whop.com" crossOrigin="anonymous" />
        <link rel="dns-prefetch" href="//whop.com" />
        <link rel="dns-prefetch" href="//fonts.googleapis.com" />
        <link rel="manifest" href="/site.webmanifest" />
        {schemas.map((schema, i) => (
          <script
            key={i}
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
          />
        ))}
      </head>
      <body>
        {children}
        <BottomDock />
        {GA_ID && GA_ID !== 'G-XXXXXXXXXX' && (
          <>
            <Script
              src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`}
              strategy="afterInteractive"
            />
            <Script id="ga4-init" strategy="afterInteractive">
              {`
                window.dataLayer = window.dataLayer || [];
                function gtag(){dataLayer.push(arguments);}
                gtag('js', new Date());
                gtag('config', '${GA_ID}', {
                  page_path: window.location.pathname,
                });
              `}
            </Script>
          </>
        )}
      </body>
    </html>
  )
}
