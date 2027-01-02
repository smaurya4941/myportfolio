import React from 'react'
import useSeen from './useSeen'

const SectionHeading = ({ title, children }) => {
  const [ref, seen] = useSeen()
  return (
    <div ref={ref} data-seen={seen || undefined} className='reveal max-w-2xl'>
      <h2 className='text-balance font-display text-[1.75rem] font-medium leading-[1.15] text-text sm:text-4xl'>{title}</h2>
      {children && <p className='mt-4 text-[15px] leading-6 text-soft'>{children}</p>}
    </div>
  )
}

export default SectionHeading
