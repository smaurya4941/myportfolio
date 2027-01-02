import React from 'react'
import SectionHeading from '../SectionHeading'

const educationItems = [
  {
    institution: 'R.R. Institute of Modern Technology, Lucknow',
    period: 'September 2022 – May 2026',
    course: 'B.Tech in Computer Science and Engineering',
    score: '85.3%',
  },
  {
    institution: 'P.D Academy, Deoria, UP',
    period: 'May 2019 – March 2021',
    course: 'Intermediate',
    score: '76.6%',
  },
  {
    institution: 'Central Public Academy, Chauri Chaura, Gorakhpur',
    period: 'May 2017 – March 2019',
    course: 'High School',
    score: '88.6%',
  },
]

const Education = () => {
  return (
    <section className='px-4 sm:px-5 md:px-8 lg:px-10'>
      <SectionHeading title='Education' />

      <div className='mt-8 divide-y divide-line border-y border-line'>
        {educationItems.map((item) => (
          <article key={item.institution} className='grid gap-1 py-5 md:grid-cols-[14rem_1fr_auto] md:gap-8'>
            <p className='text-sm leading-6 tabular-nums text-muted'>{item.period}</p>
            <div>
              <h3 className='text-base font-semibold text-text'>{item.course}</h3>
              <p className='mt-1 text-[15px] leading-6 text-soft'>{item.institution}</p>
            </div>
            <p className='text-[15px] leading-6 tabular-nums text-text'>
              <span className='text-muted md:sr-only'>Score: </span>{item.score}
            </p>
          </article>
        ))}
      </div>
    </section>
  )
}

export default Education
