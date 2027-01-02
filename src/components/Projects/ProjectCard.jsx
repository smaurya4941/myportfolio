import React from 'react'
import Tilt from '../Tilt'
import ProjectCover from './ProjectCover'

const MAX_TECH = 4

// `lead` is the large version: cover on one side, text on the other.
const ProjectCard = ({ project, lead = false, className = '' }) => {
  const { slug, title, subtitle, summary, about, tech, status, links = [] } = project
  const [primaryLink] = links
  const hiddenTech = tech.length - MAX_TECH

  return (
    <Tilt className={`rise ${className}`}>
      <article className={`slab slab-hover relative flex h-full flex-col rounded-2xl p-2.5 ${lead ? 'lg:grid lg:grid-cols-[1.55fr_1fr] lg:items-center lg:p-3.5' : ''}`}>
        {/* The cover floats above the card. Clicks pass through it to the card's link. */}
        <div className='lifted pointer-events-none'>
          <ProjectCover
            project={project}
            className='rounded-lg'
            sizes={lead ? '(min-width: 1024px) 700px, 92vw' : '(min-width: 1024px) 560px, (min-width: 768px) 45vw, 92vw'}
          />
        </div>

        <div className={`flex flex-1 flex-col px-3 pb-3 pt-5 ${lead ? 'lg:px-8 lg:py-6' : ''}`}>
          <p className='text-sm leading-5 text-muted'>{subtitle}{status && `, ${status.toLowerCase()}`}</p>
          <h3 className={`mt-1 font-semibold leading-snug text-text ${lead ? 'text-xl lg:text-2xl' : 'text-lg'}`}>
            {/* The ::after layer makes the whole card open the details. */}
            <a
              href={`#project/${slug}`}
              aria-haspopup='dialog'
              className='outline-none after:absolute after:inset-0 after:rounded-2xl focus-visible:after:outline-2 focus-visible:after:-outline-offset-2 focus-visible:after:outline-accent'
            >
              {title}
            </a>
          </h3>
          <p className='mt-2 text-[15px] leading-6 text-soft'>{lead ? about : summary}</p>
          <p className='mt-3 text-[13px] leading-5 text-muted'>
            {tech.slice(0, MAX_TECH).join(', ')}{hiddenTech > 0 && ` and ${hiddenTech} more`}
          </p>

          {primaryLink && (
            <a
              href={primaryLink.href}
              target='_blank'
              rel='noreferrer'
              aria-label={`${primaryLink.label}: ${title}`}
              className={`relative z-10 w-fit text-sm font-medium text-text underline decoration-white/30 underline-offset-4 transition-colors hover:decoration-white ${lead ? 'mt-6' : 'mt-4'}`}
            >
              {primaryLink.label}
            </a>
          )}
        </div>
      </article>
    </Tilt>
  )
}

export default ProjectCard
