import React from 'react'
import { categories } from '../../data/projects'
import ProjectCover from './ProjectCover'

const MAX_TECH = 4

const ProjectCard = ({ project }) => {
  const { slug, title, subtitle, summary, tech, category, status, links = [] } = project
  const [primaryLink] = links
  const hiddenTech = tech.length - MAX_TECH

  return (
    <article className='group relative flex flex-col overflow-hidden rounded-[1.35rem] border border-white/10 bg-[linear-gradient(180deg,rgba(255,255,255,0.05),rgba(255,255,255,0.02))] transition focus-within:border-[rgba(243,179,93,0.5)] hover:-translate-y-1 hover:border-[rgba(243,179,93,0.4)] hover:shadow-[0_24px_50px_rgba(0,0,0,0.45)]'>
      <div className='relative overflow-hidden'>
        <ProjectCover
          project={project}
          sizes='(min-width: 1280px) 380px, (min-width: 768px) 45vw, 90vw'
          className='transition duration-500 group-hover:scale-[1.03] motion-reduce:transform-none'
        />
        {status && (
          <span className='absolute right-3 top-3 rounded-full border border-white/15 bg-[rgba(8,17,31,0.9)] px-2.5 py-1 text-[11px] font-semibold text-white shadow-lg'>
            {status}
          </span>
        )}
      </div>

      <div className='flex flex-1 flex-col p-4'>
        <p className='text-xs font-semibold' style={{ color: categories[category].accent }}>{subtitle}</p>
        <h3 className='mt-1 text-lg font-bold leading-snug text-white'>
          {/* The ::after layer makes the whole card open the details. */}
          <a href={`#project/${slug}`} aria-haspopup='dialog' className='outline-none after:absolute after:inset-0'>
            {title}
          </a>
        </h3>
        <p className='mt-2 text-sm leading-6 text-[var(--color-muted)]'>{summary}</p>

        <ul className='mb-4 mt-3 flex flex-wrap gap-1.5'>
          {tech.slice(0, MAX_TECH).map((item) => (
            <li key={item} className='rounded-full border border-white/10 bg-white/5 px-2.5 py-1 text-[11px] font-semibold text-[var(--color-muted)]'>
              {item}
            </li>
          ))}
          {hiddenTech > 0 && (
            <li className='px-1 py-1 text-[11px] font-semibold text-[var(--color-muted)]'>+{hiddenTech} more</li>
          )}
        </ul>

        <div className='mt-auto flex items-center justify-between gap-3 border-t border-white/10 pt-3 text-sm font-bold'>
          <span aria-hidden='true' className='text-white transition group-hover:text-[var(--color-accent)]'>View details</span>
          {primaryLink && (
            <a
              href={primaryLink.href}
              target='_blank'
              rel='noreferrer'
              aria-label={`${primaryLink.label}: ${title}`}
              className='relative z-10 rounded-full bg-[var(--color-accent)] px-3.5 py-1.5 text-xs text-[#09111f] transition hover:bg-[#ffc779]'
            >
              {primaryLink.label}
            </a>
          )}
        </div>
      </div>
    </article>
  )
}

export default ProjectCard
