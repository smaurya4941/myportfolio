import React, { useEffect, useRef } from 'react'
import { isLowPower, onLowPower, setLowPower } from '../../lowPower'

// A liquid surface that rises behind a section as it scrolls into view.
// Put it first inside a section that has the classes `relative isolate`.
// Colours, and the still version used when animation is off, are in index.css (.pour).

const PERIOD = 360 // px; the wave repeats at this distance, so sliding it loops without a seam
const CREST = 22 // px; matches .pour-crest in index.css
const WIDTH = PERIOD * 5 // covers the 1280px page width plus one period of travel

const wavePath = (offset) => {
  const points = []
  for (let x = 0; x <= WIDTH; x += 8) {
    const angle = (x / PERIOD) * Math.PI * 2 + offset
    const height = Math.sin(angle) * 0.72 + Math.sin(angle * 2 + 1.1) * 0.28
    points.push(`${x} ${(CREST / 2 - height * (CREST / 2 - 2)).toFixed(2)}`)
  }
  return `M${points.join('L')}`
}
const BACK_WAVE = wavePath(2.4)
const FRONT_WAVE = wavePath(0)

const POOL = 6 // px; depth left when empty, matching the still version in index.css
const CALM = 0.55 // wave height at rest, as a share of the full crest
const SLOW_FRAME = 45 // ms; above the 33ms frames of phones in low-power mode
const clamp = (value, min, max) => Math.min(max, Math.max(min, value))

// Runs the animation and returns a function that stops it and restores the still version.
const startPour = (layer) => {
  const [back, front] = layer.querySelectorAll('.pour-liquid')
  const [backCrest, frontCrest] = layer.querySelectorAll('.pour-crest')
  let frame = 0
  let lastTime = 0
  let level = null // 0 = empty, 1 = full
  let swell = CALM
  let drift = 0
  let slowFrames = 0

  const stop = () => {
    cancelAnimationFrame(frame)
    observer.disconnect()
    window.removeEventListener('scroll', wake)
    window.removeEventListener('resize', wake)
    delete layer.dataset.live
    for (const element of [back, front, backCrest, frontCrest]) element.style.transform = ''
  }

  const tick = (now) => {
    frame = 0
    const elapsed = lastTime ? now - lastTime : 16
    lastTime = now
    slowFrames = elapsed > SLOW_FRAME ? slowFrames + 1 : Math.max(0, slowFrames - 0.25)
    if (slowFrames > 12) return setLowPower() // calls stop()

    // Starts as the section's top enters the screen, ends with the section centred.
    // Travel is capped at one screen so the surface stays in view in tall sections.
    const { top, height } = layer.getBoundingClientRect()
    const screen = window.innerHeight
    const travel = Math.min(height, screen)
    // The first section starts on screen, and the last may never reach the centre.
    const scrollRemaining = document.documentElement.scrollHeight - screen - window.scrollY
    const startTop = Math.min(screen * 0.85, top + window.scrollY)
    const endTop = Math.min(Math.max(screen * 0.47 - travel / 2, top - scrollRemaining), startTop - travel * 0.6)
    const target = clamp((startTop - top) / (startTop - endTop), 0, 1)

    const step = Math.min(elapsed, 50)
    if (level === null) level = target
    const gap = target - level
    level += gap * (1 - Math.exp(-step / 70))
    // The further the liquid is behind the scroll, the livelier the surface.
    const swellTarget = clamp(CALM + Math.abs(gap) * 9, CALM, 1)
    swell += (swellTarget - swell) * (1 - Math.exp(-step / (swellTarget > swell ? 90 : 420)))
    drift += (swell - CALM) * step * 0.11

    const settled = Math.abs(gap) < 0.0005 && swell - CALM < 0.01
    if (settled) level = target

    const y = (1 - level) * (travel - POOL)
    const slide = level * PERIOD * 0.9 + drift
    back.style.transform = `translate3d(0, ${(y - 10 * swell).toFixed(2)}px, 0)`
    front.style.transform = `translate3d(0, ${y.toFixed(2)}px, 0)`
    backCrest.style.transform = `translate3d(${(((slide * 0.6) % PERIOD) - PERIOD).toFixed(2)}px, 0, 0) scaleY(${swell.toFixed(3)})`
    frontCrest.style.transform = `translate3d(${(-(slide % PERIOD)).toFixed(2)}px, 0, 0) scaleY(${swell.toFixed(3)})`

    if (settled) lastTime = 0
    else frame = requestAnimationFrame(tick)
  }

  const wake = () => {
    if (!frame) frame = requestAnimationFrame(tick)
  }

  // Only listen to scrolling while the section is on screen or close to it.
  const observer = new IntersectionObserver(([entry]) => {
    window.removeEventListener('scroll', wake)
    window.removeEventListener('resize', wake)
    if (entry.isIntersecting) {
      layer.dataset.live = ''
      window.addEventListener('scroll', wake, { passive: true })
      window.addEventListener('resize', wake, { passive: true })
    } else {
      delete layer.dataset.live
    }
    wake()
  }, { rootMargin: '25% 0px' })
  observer.observe(layer)

  return stop
}

const PourScroll = () => {
  const layerRef = useRef(null)

  useEffect(() => {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)')
    let stop
    const apply = () => {
      stop?.()
      stop = reducedMotion.matches || isLowPower() ? undefined : startPour(layerRef.current)
    }
    apply()
    reducedMotion.addEventListener('change', apply)
    const unsubscribe = onLowPower(apply)
    return () => {
      reducedMotion.removeEventListener('change', apply)
      unsubscribe()
      stop?.()
    }
  }, [])

  return (
    <div ref={layerRef} className='pour' aria-hidden='true'>
      {[BACK_WAVE, FRONT_WAVE].map((wave, index) => (
        <div key={wave} className={`pour-liquid ${index ? 'pour-front' : 'pour-back'}`}>
          <svg className='pour-crest' width={WIDTH} height={CREST} viewBox={`0 0 ${WIDTH} ${CREST}`}>
            <path className='pour-fill' d={`${wave}V${CREST}H0Z`} />
            {index === 1 && <path className='pour-line' d={wave} />}
          </svg>
        </div>
      ))}
    </div>
  )
}

export default PourScroll
