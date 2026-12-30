import React from 'react'
import { categories } from '../../data/projects'
import { getProjectImage } from '../../data/projectImages'

// Drawn when a project has no image. Sizes use cqw so it scales like a picture.
const GeneratedCover = ({ project }) => {
  const { icon: Icon, title, category, tech } = project
  const { accent, label } = categories[category]

  return (
    <div
      aria-hidden='true'
      className='absolute inset-0 flex items-center gap-[4cqw] overflow-hidden pl-[5cqw]'
      style={{ background: `radial-gradient(circle at 85% 10%, ${accent}66, transparent 55%), radial-gradient(circle at 0% 100%, ${accent}2e, transparent 45%), linear-gradient(135deg, #14253f, #0a1424)` }}
    >
      <div className='w-[41cqw] shrink-0'>
        <p className='text-[6.4cqw] font-extrabold leading-[1.04] tracking-[-0.03em] text-white'>{title}</p>
        <div className='mt-[2cqw] h-[0.7cqw] w-[10cqw] rounded-full' style={{ background: accent }} />
        <p className='mt-[2cqw] text-[2.7cqw] font-bold' style={{ color: accent }}>{label}</p>
        <div className='mt-[2.6cqw] flex flex-wrap gap-[1.2cqw]'>
          {tech.slice(0, 4).map((item) => (
            <span key={item} className='rounded-[1.2cqw] border border-white/15 bg-white/10 px-[1.6cqw] py-[0.7cqw] text-[2.1cqw] font-bold text-white'>{item}</span>
          ))}
        </div>
      </div>

      <div className='h-[44cqw] w-[56cqw] shrink-0 overflow-hidden rounded-[1.6cqw] border border-white/20 bg-[#0c1829] shadow-[0_2cqw_5cqw_rgba(0,0,0,0.45)]'>
        <div className='flex h-[4cqw] items-center gap-[0.8cqw] bg-white/10 px-[1.6cqw]'>
          {['#ff5f57', '#febc2e', '#28c840'].map((color) => (
            <span key={color} className='h-[1.1cqw] w-[1.1cqw] rounded-full' style={{ background: color }} />
          ))}
        </div>
        <div className='flex h-[23cqw] items-center justify-center' style={{ background: `linear-gradient(135deg, ${accent}59, ${accent}14)`, color: accent }}>
          <Icon className='h-[14cqw] w-[14cqw]' />
        </div>
        <div className='grid grid-cols-3 gap-[1.6cqw] p-[2cqw]'>
          {[0, 1, 2].map((item) => (
            <div key={item} className='rounded-[1cqw] border border-white/10 bg-white/5 p-[1.4cqw]'>
              <div className='h-[4cqw] rounded-[0.6cqw]' style={{ background: `${accent}40` }} />
              <div className='mt-[1.3cqw] h-[0.9cqw] rounded-full bg-white/25' />
              <div className='mt-[0.9cqw] h-[0.9cqw] w-2/3 rounded-full bg-white/15' />
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

const ProjectCover = ({ project, sizes, loading = 'lazy', className = '' }) => {
  const image = getProjectImage(project.slug)

  return (
    <div className={`@container relative aspect-video w-full overflow-hidden bg-[#14253f] ${className}`}>
      {image ? (
        <img
          className='absolute inset-0 h-full w-full object-cover'
          src={image.large}
          srcSet={`${image.small} 800w, ${image.large} 1600w`}
          sizes={sizes}
          width={1600}
          height={900}
          alt={`${project.title} project cover`}
          loading={loading}
          decoding='async'
        />
      ) : (
        <GeneratedCover project={project} />
      )}
    </div>
  )
}

export default ProjectCover
