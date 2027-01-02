import React from 'react'
import { getProjectImage } from '../../data/projectImages'
import Tilt from '../Tilt'
import SectionHeading from '../SectionHeading'

const strengths = [
  {
    title: 'Full-stack web platforms',
    description:
      'I build storefronts, booking systems, admin panels and APIs with Laravel, Next.js, React and NestJS, backed by MySQL and PostgreSQL.',
  },
  {
    title: 'Mobile apps',
    description:
      'I work on Flutter and React Native apps, including payments, push notifications, maps and live updates.',
  },
  {
    title: 'Shopify and WordPress',
    description:
      'I create custom themes and plugins that business owners can edit themselves, without needing a developer for every change.',
  },
]

const velocrix = getProjectImage('velocrix-cricket-academy')

const About = () => {
  return (
    <section id='about' className='grid items-center gap-10 px-4 sm:px-5 md:grid-cols-[1.15fr_0.85fr] md:gap-12 md:px-8 lg:gap-16 lg:px-10'>
      <div>
        <SectionHeading title='I take products from first screen to deployment'>
          My projects include an Ayurvedic online store, a healthcare booking platform, a WhatsApp campaign
          tool and apps for pilgrim travel. I have a computer science background and also work with Python,
          Django and machine learning.
        </SectionHeading>

        <dl className='mt-8 divide-y divide-line border-y border-line'>
          {strengths.map((item) => (
            <div key={item.title} className='py-5'>
              <dt className='text-base font-semibold text-text'>{item.title}</dt>
              <dd className='mt-1 max-w-[36rem] text-[15px] leading-6 text-soft'>{item.description}</dd>
            </div>
          ))}
        </dl>
      </div>

      {/* The cover is cropped to its right side, which shows the website itself. */}
      <figure>
        <Tilt className='turn'>
          <a href='#project/velocrix-cricket-academy' className='monitor block'>
          <img
            className='aspect-[13/12] w-full rounded-lg object-cover object-right'
            src={velocrix.large}
            width={1600}
            height={900}
            loading='lazy'
            decoding='async'
            alt='Velocrix Cricket Academy website'
          />
          </a>
        </Tilt>
        <figcaption className='mt-8 text-sm leading-5 text-muted'>
          Velocrix Cricket Academy, a custom WordPress site with a separate interactive 3D version
        </figcaption>
      </figure>
    </section>
  )
}

export default About
