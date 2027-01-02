import React from 'react'
import pic from '../../assets/sachin.jpg'
import { projects } from '../../data/projects'
import PourScroll from '../PourScroll/PourScroll'

const Home = () => {
  return (
    <section
      id='home'
      className='relative isolate grid items-center gap-12 rounded-[20px] border border-line bg-card px-4 pb-16 pt-8 sm:px-5 md:min-h-[min(calc(100svh-7rem),46rem)] md:grid-cols-[1.2fr_0.8fr] md:px-8 md:py-12 lg:px-10'
    >
      <PourScroll />
      <div>
        <div className='flex items-center gap-3'>
          <img className='h-16 w-16 rounded-xl object-cover md:hidden' src={pic} width={2371} height={2318} alt='Sachin Maurya' />
          <p className='text-base leading-6 text-soft'>
            <span className='block font-medium text-text md:inline'>Sachin Maurya</span>
            <span className='hidden md:inline'>, </span>full-stack developer
          </p>
        </div>
        <h1 className='mt-5 max-w-[17ch] text-balance font-display text-[2.375rem] font-medium leading-[1.06] tracking-[-0.02em] text-text sm:text-5xl lg:text-[3.75rem]'>
          I build online stores, web platforms and mobile apps
        </h1>
        <p className='mt-6 max-w-[34rem] text-pretty text-base leading-7 text-soft lg:text-lg lg:leading-7'>
          I have one year of experience and work mainly with Laravel, Next.js and React. I also build with
          Flutter, React Native, Shopify and WordPress.
        </p>

        <div className='mt-8 flex flex-wrap gap-3'>
          <a
            href='#projects'
            className='inline-flex h-12 items-center rounded-[10px] bg-accent px-5 text-[15px] font-semibold text-on-accent transition-colors hover:bg-accent-hover'
          >
            View projects
          </a>
          <a
            href='#contact'
            className='inline-flex h-12 items-center rounded-[10px] border border-line bg-raised px-5 text-[15px] font-medium text-text transition-colors hover:bg-[#1e2f49]'
          >
            Contact me
          </a>
        </div>

        <p className='mt-8 max-w-[40rem] text-pretty text-sm leading-6 tabular-nums text-soft'>
          {projects.length} projects so far, plus 300+ problems solved on GeeksforGeeks and 290+ on LeetCode
        </p>
      </div>

      <img
        className='hidden aspect-[4/5] w-full max-w-[25rem] justify-self-end rounded-2xl object-cover md:block'
        src={pic}
        width={2371}
        height={2318}
        alt='Portrait of Sachin Maurya'
      />
    </section>
  )
}

export default Home
