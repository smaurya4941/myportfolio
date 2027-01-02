import React, { useRef } from 'react'

const MAX_TILT = 5 // degrees

// Leans its content towards the mouse. Styles are in index.css (.tilt).
const Tilt = ({ className = '', children }) => {
  const ref = useRef(null)

  const lean = (event) => {
    if (event.pointerType !== 'mouse') return
    const { left, top, width, height } = event.currentTarget.getBoundingClientRect()
    const x = (event.clientX - left) / width - 0.5
    const y = (event.clientY - top) / height - 0.5
    ref.current.style.setProperty('--tilt-x', `${(-y * 2 * MAX_TILT).toFixed(2)}deg`)
    ref.current.style.setProperty('--tilt-y', `${(x * 2 * MAX_TILT).toFixed(2)}deg`)
  }
  const settle = () => {
    ref.current.style.removeProperty('--tilt-x')
    ref.current.style.removeProperty('--tilt-y')
  }

  // The outer box stays flat, so the measurements do not change while the content leans.
  return (
    <div className={className} onPointerMove={lean} onPointerLeave={settle}>
      <div ref={ref} className='tilt h-full'>{children}</div>
    </div>
  )
}

export default Tilt
