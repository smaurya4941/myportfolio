import React, { useEffect, useRef, useState } from 'react'
import { isLowPower, onLowPower } from '../../lowPower'

// The glass behind the navigation. Near its rim, page content bends as it scrolls underneath.
// The lens is fixed and the browser applies it, so no script runs while scrolling.
// Plain frosted glass (.nav-glass in index.css) is used wherever the lens is not.

const RIM = 26 // px; width of the curved edge
const BEND = 22 // px; furthest the rim shifts what is behind it

// Only Chromium draws SVG filters on a backdrop. Others accept the CSS but show nothing,
// so CSS.supports() cannot tell them apart.
const canRefract = () => navigator.userAgentData?.brands.some(({ brand }) => brand === 'Chromium') ?? false

// Each pixel says how far to shift the backdrop: red = sideways, green = up or down, 128 = not at all.
const drawLens = (width, height) => {
  const canvas = document.createElement('canvas')
  canvas.width = width
  canvas.height = height
  const context = canvas.getContext('2d')
  const image = context.createImageData(width, height)
  const radius = height / 2

  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      // Vector from the pill's centre line to this pixel.
      const dx = x + 0.5 - Math.min(width - radius, Math.max(radius, x + 0.5))
      const dy = y + 0.5 - radius
      const distance = Math.hypot(dx, dy) || 1
      const curve = Math.min(1, Math.max(0, 1 - (radius - distance) / RIM)) ** 2
      const index = (y * width + x) * 4
      image.data[index] = Math.round(128 - (dx / distance) * curve * 127)
      image.data[index + 1] = Math.round(128 - (dy / distance) * curve * 127)
      image.data[index + 2] = 128
      image.data[index + 3] = 255
    }
  }
  context.putImageData(image, 0, 0)
  return { width, height, href: canvas.toDataURL() }
}

const NavGlass = () => {
  const glassRef = useRef(null)
  const [lens, setLens] = useState(null)

  useEffect(() => {
    if (!canRefract()) return
    const glass = glassRef.current
    const calm = window.matchMedia('(prefers-reduced-motion: reduce), (prefers-reduced-transparency: reduce)')
    let timer

    const update = () => {
      const { offsetWidth: width, offsetHeight: height } = glass
      setLens(calm.matches || isLowPower() || !width ? null : drawLens(width, height))
    }
    // Redraw only after resizing has paused; the first call draws straight away.
    let drawn = false
    const observer = new ResizeObserver(() => {
      clearTimeout(timer)
      if (drawn) timer = setTimeout(update, 150)
      else update()
      drawn = true
    })
    observer.observe(glass)
    calm.addEventListener('change', update)
    const unsubscribe = onLowPower(update)

    return () => {
      clearTimeout(timer)
      observer.disconnect()
      calm.removeEventListener('change', update)
      unsubscribe()
    }
  }, [])

  return (
    <>
      <div ref={glassRef} className='nav-glass' data-refract={lens ? '' : undefined} aria-hidden='true' />
      {lens && (
        <svg className='absolute h-0 w-0' aria-hidden='true' focusable='false'>
          <filter
            id='nav-lens'
            x='0'
            y='0'
            width={lens.width}
            height={lens.height}
            filterUnits='userSpaceOnUse'
            primitiveUnits='userSpaceOnUse'
            colorInterpolationFilters='sRGB'
          >
            <feImage href={lens.href} x='0' y='0' width={lens.width} height={lens.height} preserveAspectRatio='none' result='lens' />
            <feDisplacementMap in='SourceGraphic' in2='lens' scale={BEND * 2} xChannelSelector='R' yChannelSelector='G' />
          </filter>
        </svg>
      )}
    </>
  )
}

export default NavGlass
