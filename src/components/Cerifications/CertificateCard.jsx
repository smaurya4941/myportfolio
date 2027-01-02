import React from 'react'
import Tilt from '../Tilt'

function CertificateCard({ name, image, link }) {
  return (
    <li>
      <Tilt className='rise'>
        <a href={link} target='_blank' rel='noreferrer' aria-label={`View certificate: ${name}`} className='frame block'>
          <span className='frame-mat flex aspect-[7/5] items-center justify-center'>
            <img className='max-h-full max-w-full object-contain' src={image} alt='' loading='lazy' />
          </span>
        </a>
      </Tilt>
      <h3 className='mt-6 text-base font-semibold text-text'>{name}</h3>
      <a
        href={link}
        target='_blank'
        rel='noreferrer'
        aria-hidden='true'
        tabIndex={-1}
        className='mt-1 inline-block text-sm text-soft underline decoration-white/30 underline-offset-4 transition-colors hover:text-text hover:decoration-white'
      >
        View certificate
      </a>
    </li>
  )
}

export default CertificateCard
