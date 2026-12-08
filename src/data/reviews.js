import all from './whop-reviews.json'

// Every written review on the Uncharted Territory Whop listing (public reviews API behind
// whop.com/uncharted/products/uncharted), exported verbatim on 8 Dec 2026. Newest first.
export const REVIEWS = all

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']
export function formatDate(iso) {
  const [y, m, d] = iso.split('-').map(Number)
  return `${d} ${MONTHS[m - 1]} ${y}`
}
