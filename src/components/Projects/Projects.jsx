import React, { useEffect, useRef, useState, useSyncExternalStore } from 'react'
import { categories, projects } from '../../data/projects'
import ProjectCard from './ProjectCard'
import ProjectDialog from './ProjectDialog'
import SectionHeading from '../SectionHeading'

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

  const isFeatured = filterId === 'featured'
  const [leadProject, ...otherFeatured] = activeFilter.items

  return (
    <section ref={sectionRef} id='projects' className='px-4 sm:px-5 md:px-8 lg:px-10'>
      <SectionHeading title='Stores, platforms and apps I have worked on'>
        Open any project for its features, technologies and my role.
      </SectionHeading>

      <div role='group' aria-label='Filter projects' className='mt-8 flex flex-wrap gap-2'>
        {filters.map((filter) => {
          const isActive = filter.id === filterId
          return (
            <button
              key={filter.id}
              type='button'
              aria-pressed={isActive}
              onClick={() => setFilterId(filter.id)}
              className={`h-10 cursor-pointer rounded-[10px] border px-3.5 text-sm font-medium transition-colors ${isActive
                ? 'border-transparent bg-accent text-on-accent'
                : 'border-line text-soft hover:bg-white/5 hover:text-text'}`}
            >
              {filter.label} <span className='ml-1 tabular-nums opacity-75'>{filter.items.length}</span>
            </button>
          )
        })}
      </div>

      {isFeatured ? (
        <div className='mt-6 grid gap-4 md:grid-cols-2 lg:grid-cols-6'>
          <ProjectCard project={leadProject} lead className='md:col-span-2 lg:col-span-6' />
          {/* Two wider cards, then three narrower ones. */}
          {otherFeatured.map((project, index) => (
            <ProjectCard
              key={project.slug}
              project={project}
              className={index < 2 ? 'lg:col-span-3' : 'md:last:col-span-2 lg:col-span-2'}
            />
          ))}
        </div>
      ) : (
        <div className='mt-6 grid gap-4 md:grid-cols-2 lg:grid-cols-3'>
          {activeFilter.items.map((project) => (
            <ProjectCard key={project.slug} project={project} />
          ))}
        </div>
      )}

      {isFeatured && (
        <button
          type='button'
          onClick={() => setFilterId('all')}
          className='mt-6 h-11 cursor-pointer rounded-[10px] border border-line bg-raised px-5 text-[15px] font-medium text-text transition-colors hover:bg-[#1e2f49]'
        >
          View all {projects.length} projects
        </button>
      )}

      {openProject && <ProjectDialog key={openProject.slug} project={openProject} onClose={closeProject} />}
    </section>
  )
}

export default Projects
