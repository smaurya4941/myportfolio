import React, { useEffect, useRef } from 'react'
import { RiCloseLine } from '@remixicon/react'
import { categories } from '../../data/projects'
import ProjectCover from './ProjectCover'

const ProjectDialog = ({ project, onClose }) => {
  const dialogRef = useRef(null)
  const { title, subtitle, about, sections, tech, role, company, status, category, links = [] } = project

  // No close() on cleanup: its async close event would dismiss the dialog when StrictMode re-runs effects.
  useEffect(() => {
    if (!dialogRef.current.open) dialogRef.current.showModal()
  }, [])

  const close = () => dialogRef.current.close()

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby='project-dialog-title'
      onClose={onClose}
      onClick={(event) => event.target === dialogRef.current && close()}
      className='m-auto max-h-[calc(100dvh-1.5rem)] w-[calc(100%-1.5rem)] max-w-3xl overflow-hidden rounded-[1.5rem] border border-[var(--color-border)] bg-[#0f1c30] p-0 text-[var(--color-text)] shadow-2xl backdrop:bg-[rgba(3,8,16,0.8)]'
    >
      <button
        type='button'
        onClick={close}
        aria-label='Close project details'
        className='absolute right-3 top-3 z-10 flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-white/15 bg-[rgba(8,17,31,0.85)] text-white transition hover:bg-[#1b2c47]'
      >
        <RiCloseLine size={22} />
      </button>

      <div className='max-h-[calc(100dvh-1.625rem)] overflow-y-auto overscroll-contain'>
        <ProjectCover project={project} sizes='(min-width: 800px) 768px, 95vw' loading='eager' />

        <div className='p-5 sm:p-7'>
          <p className='text-sm font-semibold' style={{ color: categories[category].accent }}>
            {categories[category].label} · {subtitle}
          </p>
          <h2 id='project-dialog-title' className='mt-1 text-2xl font-extrabold leading-tight text-white sm:text-3xl'>{title}</h2>
          <p className='mt-3 text-[15px] leading-7 text-[var(--color-muted)]'>{about}</p>

          {(role || company || status) && (
            <dl className='mt-5 flex flex-wrap gap-x-12 gap-y-4 border-y border-white/10 py-4 text-sm leading-6'>
              {role && (
                <div>
                  <dt className='font-bold text-white'>My role</dt>
                  <dd className='text-[var(--color-muted)]'>{role}</dd>
                </div>
              )}
              {company && (
                <div>
                  <dt className='font-bold text-white'>Built at</dt>
                  <dd className='text-[var(--color-muted)]'>{company}</dd>
                </div>
              )}
              {status && (
                <div>
                  <dt className='font-bold text-white'>Status</dt>
                  <dd className='text-[var(--color-muted)]'>{status}</dd>
                </div>
              )}
            </dl>
          )}

          {sections.map((section) => (
            <div key={section.title} className='mt-5'>
              <h3 className='font-bold text-white'>{section.title}</h3>
              <ul className='mt-2 list-disc space-y-1.5 pl-5 text-sm leading-6 text-[var(--color-muted)] marker:text-[var(--color-accent)]'>
                {section.items.map((item) => <li key={item}>{item}</li>)}
              </ul>
            </div>
          ))}

          <h3 className='mt-5 font-bold text-white'>Technologies</h3>
          <ul className='mt-2.5 flex flex-wrap gap-2'>
            {tech.map((item) => (
              <li key={item} className='rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs font-semibold text-[var(--color-text)]'>{item}</li>
            ))}
          </ul>

          {links.length > 0 && (
            <div className='mt-6 flex flex-wrap gap-3'>
              {links.map((link, index) => (
                <a
                  key={link.href}
                  href={link.href}
                  target='_blank'
                  rel='noreferrer'
                  className={`rounded-full border px-5 py-2.5 text-sm font-bold transition ${index === 0
                    ? 'border-transparent bg-[var(--color-accent)] text-[#09111f] hover:bg-[#ffc779]'
                    : 'border-white/15 text-white hover:bg-white/5'}`}
                >
                  {link.label}
                </a>
              ))}
            </div>
          )}
        </div>
      </div>
    </dialog>
  )
}

export default ProjectDialog
