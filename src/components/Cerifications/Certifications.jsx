import React from 'react'
import completePython from '../../assets/CompletePython.png'
import pythonAndDjango from '../../assets/Python_Django.png'
import spi from '../../assets/softpro.png'
import CertificateCard from './CertificateCard'
import CountUp from '../CountUp'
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
  { value: 300, suffix: '+', label: 'problems solved on GeeksforGeeks' },
  { value: 290, suffix: '+', label: 'problems solved on LeetCode' },
  { value: 4, suffix: ' stars', label: 'in Java on HackerRank' },
]

function Certifications() {
  return (
    <section id='certificates' className='px-4 sm:px-5 md:px-8 lg:px-10'>
      <SectionHeading title='Certifications and coding practice' />

      <ul className='mt-10 grid gap-10 sm:grid-cols-2 lg:grid-cols-3'>
        {certificates.map((certificate) => (
          <CertificateCard key={certificate.name} {...certificate} />
        ))}
      </ul>
      <p className='mt-8 text-[15px] leading-6 text-soft'>
        Also certified in Java Programming, Machine Learning and DSA
      </p>

      <dl className='mt-10 grid gap-5 border-t border-line pt-8 sm:grid-cols-3'>
        {practice.map((item) => (
          <div key={item.label} className='flex flex-col-reverse justify-end'>
            <dt className='mt-2 text-[15px] leading-6 text-soft'>{item.label}</dt>
            <dd className='text-[2rem] font-medium leading-none tabular-nums text-text'><CountUp value={item.value} suffix={item.suffix} /></dd>
          </div>
        ))}
      </dl>
    </section>
  )
}

export default Certifications
