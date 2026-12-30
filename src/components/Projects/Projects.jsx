import React, { useEffect, useRef, useState, useSyncExternalStore } from 'react'
import { categories, projects } from '../../data/projects'
import ProjectCard from './ProjectCard'
import ProjectDialog from './ProjectDialog'

const filters = [
  { id: 'featured', label: 'Featured', items: projects.filter((project) => project.featured) },
  { id: 'all', label: 'All', items: projects },
  ...Object.entries(categories).map(([id, { label }]) => ({
    id,
    label,
    items: projects.filter((project) => project.category === id),
  })),
]

// The open project lives in the URL (#project/<slug>), so it can be shared and the back button closes it.
const PROJECT_HASH = '#project/'

const subscribeToHash = (callback) => {
  window.addEventListener('hashchange', callback)
  return () => window.removeEventListener('hashchange', callback)
}
const getHash = () => window.location.hash

const closeProject = () => {
  if (!getHash().startsWith(PROJECT_HASH)) return
  // replaceState avoids a scroll jump but fires no event, so notify subscribers ourselves.
  window.history.replaceState(null, '', '#projects')
  window.dispatchEvent(new Event('hashchange'))
}

const Projects = () => {
  const sectionRef = useRef(null)
  const [filterId, setFilterId] = useState('featured')
  const hash = useSyncExternalStore(subscribeToHash, getHash)

  const activeFilter = filters.find((filter) => filter.id === filterId)
  const openProject = hash.startsWith(PROJECT_HASH)
    ? projects.find((project) => project.slug === hash.slice(PROJECT_HASH.length))
    : undefined

  // Arriving from a shared project link: put the projects section behind the dialog.
  useEffect(() => {
    if (getHash().startsWith(PROJECT_HASH)) sectionRef.current.scrollIntoView({ behavior: 'instant' })
  }, [])

  return (
    <section ref={sectionRef} id='projects' className='rounded-[1.75rem] border border-[var(--color-border)] bg-[var(--color-surface)] p-5 shadow-[0_22px_70px_rgba(0,0,0,0.22)] md:p-7'>
      <div className='flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between'>
        <div>
          <p className='text-xs font-bold uppercase tracking-[0.2em] text-[var(--color-accent)]'>Projects</p>
          <h2 className='mt-2 font-[family-name:var(--font-display)] text-[1.9rem] leading-tight text-white sm:text-[2.2rem]'>Web platforms, mobile apps, online stores and business websites.</h2>
        </div>
        <p className='max-w-lg text-sm leading-6 text-[var(--color-muted)]'>
          Built with Laravel, Next.js, NestJS, Flutter, React Native, Shopify, WordPress and Python.
          Open any project for its features, technologies and my role.
        </p>
      </div>

      <div role='group' aria-label='Filter projects' className='mt-6 flex flex-wrap gap-2'>
        {filters.map((filter) => {
          const isActive = filter.id === filterId
          return (
            <button
              key={filter.id}
              type='button'
              aria-pressed={isActive}
              onClick={() => setFilterId(filter.id)}
              className={`cursor-pointer rounded-full border px-4 py-2 text-sm font-semibold transition ${isActive
                ? 'border-transparent bg-[var(--color-accent)] text-[#09111f]'
                : 'border-white/10 text-[var(--color-muted)] hover:bg-white/5 hover:text-white'}`}
            >
              {filter.label} <span className='ml-1 tabular-nums opacity-75'>{filter.items.length}</span>
            </button>
          )
        })}
      </div>

      <div className='mt-5 grid gap-4 md:grid-cols-2 xl:grid-cols-3'>
        {activeFilter.items.map((project) => (
          <ProjectCard key={project.slug} project={project} />
        ))}
      </div>

      {filterId === 'featured' && (
        <div className='mt-6 flex justify-center'>
          <button
            type='button'
            onClick={() => setFilterId('all')}
            className='cursor-pointer rounded-full border border-[rgba(243,179,93,0.35)] bg-[var(--color-accent-soft)] px-5 py-2.5 text-sm font-bold text-[var(--color-accent)] transition hover:bg-[rgba(243,179,93,0.22)]'
          >
            View all {projects.length} projects
          </button>
        </div>
      )}

      {openProject && <ProjectDialog key={openProject.slug} project={openProject} onClose={closeProject} />}
    </section>
  )
}

export default Projects
