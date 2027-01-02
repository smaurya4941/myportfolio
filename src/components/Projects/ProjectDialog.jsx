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
      className='m-auto max-h-[calc(100dvh-1.5rem)] w-[calc(100%-1.5rem)] max-w-3xl overflow-hidden rounded-[20px] border border-line bg-card p-0 text-text backdrop:bg-[rgba(3,8,16,0.8)]'
    >
      <button
        type='button'
        onClick={close}
        aria-label='Close project details'
        className='absolute right-3 top-3 z-10 flex h-11 w-11 cursor-pointer items-center justify-center rounded-[10px] border border-line bg-page text-text transition-colors hover:bg-raised'
      >
        <RiCloseLine size={22} />
      </button>

      <div className='max-h-[calc(100dvh-1.625rem)] overflow-y-auto overscroll-contain'>
        <ProjectCover project={project} sizes='(min-width: 800px) 768px, 95vw' loading='eager' />

        <div className='p-5 sm:p-7'>
          <p className='text-sm text-muted'>
            {categories[category].label}, {subtitle}
          </p>
          <h2 id='project-dialog-title' className='mt-1 text-2xl font-semibold leading-tight text-text sm:text-3xl'>{title}</h2>
          <p className='mt-3 text-[15px] leading-7 text-soft'>{about}</p>

          {(role || company || status) && (
            <dl className='mt-5 flex flex-wrap gap-x-12 gap-y-4 border-y border-line py-4 text-sm leading-6'>
              {role && (
                <div>
                  <dt className='font-semibold text-text'>My role</dt>
                  <dd className='text-soft'>{role}</dd>
                </div>
              )}
              {company && (
                <div>
                  <dt className='font-semibold text-text'>Built at</dt>
                  <dd className='text-soft'>{company}</dd>
                </div>
              )}
              {status && (
                <div>
                  <dt className='font-semibold text-text'>Status</dt>
                  <dd className='text-soft'>{status}</dd>
                </div>
              )}
            </dl>
          )}

          {sections.map((section) => (
            <div key={section.title} className='mt-5'>
              <h3 className='font-semibold text-text'>{section.title}</h3>
              <ul className='mt-2 list-disc space-y-1.5 pl-5 text-sm leading-6 text-soft marker:text-muted'>
                {section.items.map((item) => <li key={item}>{item}</li>)}
              </ul>
            </div>
          ))}

          <h3 className='mt-5 font-semibold text-text'>Technologies</h3>
          <p className='mt-2 text-sm leading-6 text-soft'>{tech.join(', ')}</p>

          {links.length > 0 && (
            <div className='mt-6 flex flex-wrap gap-3'>
              {links.map((link, index) => (
                <a
                  key={link.href}
                  href={link.href}
                  target='_blank'
                  rel='noreferrer'
                  className={`rounded-[10px] border px-5 py-2.5 text-sm font-medium transition-colors ${index === 0
                    ? 'border-transparent bg-accent text-on-accent hover:bg-accent-hover'
                    : 'border-line text-text hover:bg-white/5'}`}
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
