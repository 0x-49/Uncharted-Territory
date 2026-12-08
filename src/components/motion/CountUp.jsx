'use client'
import { useEffect, useRef, useState } from 'react'

// Server renders the final, verified value. The count-up runs only when the number scrolls
// into view and motion is allowed, and it always lands exactly on `value`.
export default function CountUp({ value, decimals = 0, prefix = '', suffix = '', duration = 1400 }) {
  const [shown, setShown] = useState(value)
  const ref = useRef(null)
  const done = useRef(false)
  useEffect(() => {
    const el = ref.current
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting || done.current) return
      done.current = true
      io.disconnect()
      let start
      const tick = (t) => {
        if (!start) start = t
        const k = Math.min(1, (t - start) / duration)
        const eased = 1 - Math.pow(1 - k, 3)
        setShown(k < 1 ? value * eased : value)
        if (k < 1) requestAnimationFrame(tick)
      }
      setShown(0)
      requestAnimationFrame(tick)
    }, { threshold: 0.6 })
    io.observe(el)
    return () => io.disconnect()
  }, [value, duration])
  const text = shown.toLocaleString('en-GB', { minimumFractionDigits: decimals, maximumFractionDigits: decimals })
  return (
    <span ref={ref} data-countup={value}>
      {prefix}{text}{suffix}
    </span>
  )
}
