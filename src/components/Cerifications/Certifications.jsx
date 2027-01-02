import React from 'react'
import completePython from '../../assets/CompletePython.png'
import pythonAndDjango from '../../assets/Python_Django.png'
import spi from '../../assets/softpro.png'
import CertificateCard from './CertificateCard'
import SectionHeading from '../SectionHeading'

const certificates = [
  {
    name: "Python with Django",
    image: spi,
    link: "https://drive.google.com/file/d/1M0nP0zGmuwH5uXRAcYZBG4FPO3BVqlOA/view?usp=sharing",
  },
  {
    name: "Python & Django Framework",
    image: pythonAndDjango,
    link: "https://drive.google.com/file/d/1HBWb6UPtZmk8h-LQohr7vV0qkc-cnhpW/view?usp=sharing",
  },
  {
    name: "Complete Python",
    image: completePython,
    link: "https://drive.google.com/file/d/1qUM_oPm4p6nmPUbjceeOoUCFGGgTDmV0/view?usp=sharing",
  },
]

const practice = [
  { figure: '300+', label: 'problems solved on GeeksforGeeks' },
  { figure: '290+', label: 'problems solved on LeetCode' },
  { figure: '4 stars', label: 'in Java on HackerRank' },
]

function Certifications() {
  return (
    <section id='certificates' className='px-4 sm:px-5 md:px-8 lg:px-10'>
      <SectionHeading title='Certifications and coding practice' />

      <div className='mt-8 grid gap-10 md:grid-cols-[1.15fr_0.85fr] md:gap-12 lg:gap-16'>
        <div>
          <ul className='divide-y divide-line border-y border-line'>
            {certificates.map((certificate) => (
              <CertificateCard key={certificate.name} {...certificate} />
            ))}
          </ul>
          <p className='mt-4 text-[15px] leading-6 text-soft'>
            Also certified in Java Programming, Machine Learning and DSA
          </p>
        </div>

        <dl className='divide-y divide-line self-start border-y border-line'>
          {practice.map((item) => (
            <div key={item.label} className='flex flex-col-reverse py-5'>
              <dt className='mt-1 text-[15px] leading-6 text-soft'>{item.label}</dt>
              <dd className='text-[1.75rem] font-medium leading-none tabular-nums text-text'>{item.figure}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}

export default Certifications
