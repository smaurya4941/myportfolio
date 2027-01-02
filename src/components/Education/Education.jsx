import React from 'react'
import SectionHeading from '../SectionHeading'
import useSeen from '../useSeen'

// Drawn as a stack of books: `cover` is the colour, `inset` how far each one sits in from the edge.
const educationItems = [
  {
    institution: 'R.R. Institute of Modern Technology, Lucknow',
    period: 'September 2022 – May 2026',
    course: 'B.Tech in Computer Science and Engineering',
    score: '85.3%',
    cover: '#264372',
    inset: 'md:ml-10 md:mr-16',
  },
  {
    institution: 'P.D Academy, Deoria, UP',
    period: 'May 2019 – March 2021',
    course: 'Intermediate',
    score: '76.6%',
    cover: '#6b4229',
    inset: 'md:ml-20 md:mr-5',
  },
  {
    institution: 'Central Public Academy, Chauri Chaura, Gorakhpur',
    period: 'May 2017 – March 2019',
    course: 'High School',
    score: '88.6%',
    cover: '#2f4a52',
    inset: 'md:ml-3 md:mr-8',
  },
]

const Education = () => {
  const [stackRef, seen] = useSeen(0.4)

  return (
    <section className='px-4 sm:px-5 md:px-8 lg:px-10'>
      <SectionHeading title='Education' />

      <div ref={stackRef} data-seen={seen || undefined} className='books mt-10'>
        {educationItems.map((item, index) => (
          <article key={item.institution} className={`book ${item.inset}`} style={{ '--cover': item.cover, '--from': index % 2 ? '3rem' : '-3rem', '--step': educationItems.length - 1 - index }}>
            <div className='grid gap-x-8 gap-y-1 md:grid-cols-[1fr_auto] md:items-center'>
              <div>
                <h3 className='text-base font-semibold text-white md:text-lg'>{item.course}</h3>
                <p className='text-[15px] leading-6 text-white/85'>{item.institution}</p>
              </div>
              <p className='text-sm leading-6 tabular-nums text-white/85 md:text-right'>
                <span className='block text-base font-semibold text-white'>{item.score}</span>
                {item.period}
              </p>
            </div>
          </article>
        ))}
        <div className='shelf' aria-hidden='true' />
      </div>
    </section>
  )
}

export default Education
