import React from 'react'

function CertificateCard({ name, image, link }) {
  return (
    <li className='flex items-center gap-4 py-4'>
      <span className='flex h-16 w-24 shrink-0 items-center justify-center rounded-lg bg-white p-2'>
        <img className='max-h-full w-auto object-contain' src={image} alt='' loading='lazy' />
      </span>
      <div>
        <h3 className='text-base font-semibold text-text'>{name}</h3>
        <a
          href={link}
          target='_blank'
          rel='noreferrer'
          aria-label={`View certificate: ${name}`}
          className='mt-1 inline-block text-sm text-soft underline decoration-white/30 underline-offset-4 transition-colors hover:text-text hover:decoration-white'
        >
          View certificate
        </a>
      </div>
    </li>
  )
}

export default CertificateCard
