import React, { lazy, Suspense, useEffect, useRef, useState } from 'react'
import portrait from '../../assets/workbench/portrait.webp'
import poster from '../../assets/workbench/poster.webp'
import { projects } from '../../data/projects'
import { isLowPower } from '../../lowPower'
import SceneBoundary from '../Workbench/SceneBoundary'

// The 3D code is a separate download, fetched only after the text is on screen.
const WorkbenchScene = lazy(() => import('../Workbench/WorkbenchScene'))

const FEATURED = '#project/kare-ons-herbal'
const STICKY_TOP = 88 // px; matches .hero-panel in index.css

// Everyone else keeps the still picture of the same desk.
const canRender3D = () => {
  if (isLowPower() || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return false
  try {
    const context = document.createElement('canvas').getContext('webgl2')
    context?.getExtension('WEBGL_lose_context')?.loseContext()
    return Boolean(context)
  } catch {
    return false
  }
}

const fade = (element, opacity) => {
  element.style.opacity = opacity
  element.style.visibility = opacity > 0.01 ? 'visible' : 'hidden' // also keeps hidden links out of the tab order
}

const Home = () => {
  const trackRef = useRef(null)
  const panelRef = useRef(null)
  const textRef = useRef(null)
  const captionRef = useRef(null)
  const motion = useRef({ progress: 0, pinned: false, x: 0, y: 0 })
  const [use3D, setUse3D] = useState(canRender3D)
  const [load, setLoad] = useState(false)
  const [ready, setReady] = useState(false)

  useEffect(() => {
    if (!use3D) return
    const start = () => setLoad(true)
    if (!window.requestIdleCallback) {
      const timer = setTimeout(start, 600)
      return () => clearTimeout(timer)
    }
    const idle = window.requestIdleCallback(start, { timeout: 2000 })
    return () => window.cancelIdleCallback(idle)
  }, [use3D])

  useEffect(() => {
    const update = () => {
      const { top, height } = trackRef.current.getBoundingClientRect()
      const travel = height - panelRef.current.offsetHeight
      const pinned = travel > 50
      const distance = pinned ? (STICKY_TOP - top) / travel : -top / height
      const progress = Math.min(1, Math.max(0, distance))
      const changed = progress !== motion.current.progress || pinned !== motion.current.pinned
      Object.assign(motion.current, { progress, pinned })
      const follow = pinned && ready
      fade(textRef.current, follow ? Math.max(0, 1 - progress / 0.35) : 1)
      fade(captionRef.current, follow ? Math.min(1, Math.max(0, (progress - 0.8) / 0.12)) : 0)
      if (changed) motion.current.invalidate?.()
    }
    update()
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    return () => {
      window.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
    }
  }, [ready])

  const followPointer = (event) => {
    if (event.pointerType !== 'mouse') return
    const { left, top, width, height } = panelRef.current.getBoundingClientRect()
    motion.current.x = ((event.clientX - left) / width) * 2 - 1
    motion.current.y = ((event.clientY - top) / height) * 2 - 1
    motion.current.invalidate?.()
  }

  return (
    <section id='home' ref={trackRef} className='hero-track' data-3d={use3D ? '' : undefined}>
      <div ref={panelRef} onPointerMove={followPointer} className='hero-panel relative isolate overflow-hidden rounded-[20px] border border-line bg-card'>
        <div className='hero-scene' aria-hidden='true'>
          {!use3D && <img className='absolute inset-0 h-full w-full object-cover object-[78%_50%] lg:object-center' src={poster} width={1230} height={786} alt='' />}
          {use3D && load && (
            <div className={`absolute inset-0 transition-opacity duration-700 ${ready ? 'opacity-100' : 'opacity-0'}`}>
              <SceneBoundary onError={() => setUse3D(false)}>
                <Suspense fallback={null}>
                  <WorkbenchScene
                    motion={motion}
                    compact={window.innerWidth < 1024}
                    started={ready}
                    onReady={() => setReady(true)}
                    onOpen={() => { window.location.hash = FEATURED }}
                  />
                </Suspense>
              </SceneBoundary>
            </div>
          )}
        </div>

        <div ref={textRef} className='hero-text relative px-4 pt-8 sm:px-5 md:px-8 lg:px-10'>
          <div className='hero-shade' aria-hidden='true' />
          <div className='flex items-center gap-3'>
            <img className='h-16 w-16 rounded-xl object-cover' src={portrait} width={192} height={192} alt='Sachin Maurya' />
            <p className='text-base leading-6 text-soft'>
              <span className='block font-medium text-text'>Sachin Maurya</span>
              full-stack developer
            </p>
          </div>
          <h1 className='mt-5 max-w-[14ch] text-balance font-display text-[2.375rem] font-medium leading-[1.06] tracking-[-0.02em] text-text sm:text-5xl xl:text-[3.5rem]'>
            I build online stores, web platforms and mobile apps
          </h1>
          <p className='mt-6 max-w-[28rem] lg:max-w-[23rem] text-pretty text-base leading-7 text-soft xl:max-w-[28rem]'>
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

          <p className='mt-8 max-w-[24rem] text-pretty text-sm leading-6 tabular-nums text-soft'>
            {projects.length} projects so far, plus 300+ problems solved on GeeksforGeeks and 290+ on LeetCode
          </p>
        </div>

        <div ref={captionRef} className='invisible absolute bottom-6 left-6 flex items-center gap-5 rounded-xl border border-line bg-card px-5 py-3.5 opacity-0'>
          <p className='text-[15px] leading-6 text-soft'>
            <span className='font-medium text-text'>Kare Ons Herbal</span>, an online store I am building
          </p>
          <a href={FEATURED} className='text-sm font-medium text-text underline decoration-white/30 underline-offset-4 transition-colors hover:decoration-white'>
            See the project
          </a>
        </div>
      </div>
    </section>
  )
}

export default Home
