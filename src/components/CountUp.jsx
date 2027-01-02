import React, { useEffect, useState } from 'react'
import useSeen from './useSeen'

const DURATION = 1100 // ms

// Counts up to `value` the first time it is seen.
const CountUp = ({ value, suffix = '' }) => {
  const [ref, seen] = useSeen(0.8)
  const [still] = useState(() => window.matchMedia('(prefers-reduced-motion: reduce)').matches)
  const [shown, setShown] = useState(0)

  useEffect(() => {
    if (!seen || still) return
    let frame
    let start
    const tick = (now) => {
      start ??= now
      const t = Math.min(1, (now - start) / DURATION)
      setShown(Math.round(value * (1 - (1 - t) ** 4)))
      if (t < 1) frame = requestAnimationFrame(tick)
    }
    frame = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frame)
  }, [seen, still, value])

  return <span ref={ref}>{still ? value : shown}{suffix}</span>
}

export default CountUp
