'use client'
import { trackAffiliate } from '@/hooks/useTrackClick'

// External Whop link with GA4 click tracking. rel includes sponsored for affiliate links.
export default function TrackedLink({ href, event = 'cta', children, ...rest }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer sponsored" onClick={trackAffiliate(event)} {...rest}>
      {children}
    </a>
  )
}
