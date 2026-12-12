export const AFFILIATE_LINK = 'https://whop.com/stock-levels-university/stock-levels-university?a=digitalartlab'

// Legacy aliases always use AFFILIATE_LINK for new code.
export const WHOP_URL = AFFILIATE_LINK
export const WHOP_CHECKOUT_URL = AFFILIATE_LINK

// Uncharted Territory Whop page returned 404 on 2026-12-12. Primary link is the labelled alternative, Stock Levels University at $200/month (registry panel extract 4 Dec 2026, live page checked 2026-12-12).
export const VERIFIED_AT = '2026-12-12'

export const COMMUNITY_STATS = {
  // Live Whop page shows "892 joined" kept as exact verified number.
  members: '892+',
  // Live Whop page shows 5.0 (162 reviews). Site previously claimed 4.97; corrected up.
  rating: '5.0',
  reviewCount: '162',
  // Editorial / not-strictly-verifiable; kept as qualitative ranges.
  hoursOfContent: '100+',
  liveSessionsMonthly: '50+',
  foundedYear: '2022',
}

export const PRICING = {
  price: '$200',
  period: 'month',
  cancellation: 'Cancel anytime',
  guarantee: 'Check current terms on Whop',
}

export const SOCIAL_LINKS = {
  bracco: 'https://x.com/Braczyy',
  tsdr: 'https://x.com/TSDR_Trading',
  substack: 'https://substack.com/@unchartedterritoryy',
}
