import { useEffect, useRef, useState } from 'react'

// True once the element has scrolled into view, and it stays true.
const useSeen = (threshold = 0.25) => {
  const ref = useRef(null)
  const [seen, setSeen] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return
      setSeen(true)
      observer.disconnect()
    }, { threshold })
    observer.observe(ref.current)
    return () => observer.disconnect()
  }, [threshold])

  return [ref, seen]
}

export default useSeen
