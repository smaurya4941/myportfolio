import React from 'react'
import { categories } from '../../data/projects'

// Shows the project's screenshot if it has one, otherwise a cover tinted by category.
const ProjectCover = ({ project, className = '' }) => {
  const { icon: Icon, image, title, category } = project

  if (image) {
    return <img className={`w-full object-cover ${className}`} src={image} alt={`${title} screenshot`} loading='lazy' />
  }

  const { accent } = categories[category]

  return (
    <div
      aria-hidden='true'
      className={`relative flex w-full items-center justify-center overflow-hidden ${className}`}
      style={{ background: `radial-gradient(circle at 75% 15%, ${accent}40, transparent 60%), linear-gradient(135deg, #14253f, #0a1424)` }}
    >
      <div className='absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.035)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.035)_1px,transparent_1px)] bg-[size:24px_24px]' />
      <Icon className='absolute -bottom-8 -right-5 opacity-[0.09]' size={150} color={accent} />
      <div
        className='relative flex h-16 w-16 items-center justify-center rounded-2xl border bg-[rgba(8,17,31,0.65)]'
        style={{ borderColor: `${accent}59`, color: accent }}
      >
        <Icon size={32} />
      </div>
    </div>
  )
}

export default ProjectCover
