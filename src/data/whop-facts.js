// Single source for every number this site shows about Uncharted Territory.
// Source: the live Whop listing whop.com/uncharted/products/uncharted (store page data and
// the public reviews API behind it), checked 8 December 2026. Affiliate link is the panel
// product link, kept byte-identical (see constants/index.js).
export const CHECKED_ON = '8 December 2026'
export const CHECKED_ISO = '2026-12-08'

export const PLANS = [
  {
    id: '28-day',
    name: '28-day plan',
    price: 89.99,
    priceLabel: '$89.99',
    period: 'every 28 days',
    note: 'Renews every 4 weeks, not every calendar month.',
  },
  {
    id: 'annual',
    name: 'Annual plan',
    price: 899,
    priceLabel: '$899',
    period: 'a year',
    // 13 x $89.99 = $1,169.87 over 52 weeks; $1,169.87 - $899 = $270.87. Our arithmetic, not a Whop claim.
    note: 'Thirteen 28-day renewals would cost $1,169.87, so the annual plan works out $270.87 cheaper over a year.',
  },
]

export const BILLING = {
  trial: 'No free trial',
  refunds: 'No refunds',
  cancel: 'Cancel anytime in your Whop account before the next charge; access runs to the end of the paid period.',
}

export const RATING = {
  average: 4.93,
  ratings: 200,
  fiveStar: 194,
  fourStar: 3,
  oneStar: 3,
  written: 162,
}

export const SESSION = {
  zoom: '9 AM ET',
  zoomLong: '9 AM ET, half an hour before the 9:30 open, every market day',
}

export const INCLUDED = [
  'Live Zoom at 9 AM ET every market morning with Patrick (TSDR) and Bracco',
  'Every session recorded, with a recap the same day',
  'Live options flow and news all day',
  'Trade ideas and alerts from Manrav and Jersace, each in their own channel',
  'Swing ideas and workshops from Elite Swing Traders',
  'Sunday Scans to prep the week',
  'Years of recorded workshops',
  'A free 1-on-1 onboarding call to get you set up',
]
