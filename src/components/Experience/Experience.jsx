import React from 'react'
import SectionHeading from '../SectionHeading'

// Opens the project's details dialog (see Projects.jsx).
const ProjectLink = ({ slug, children }) => (
  <a
    href={`#project/${slug}`}
    className='font-medium text-text underline decoration-white/30 underline-offset-4 transition-colors hover:decoration-white'
  >
    {children}
  </a>
)

const jobs = [
  {
    period: 'September 2026 – Present',
    role: 'Senior Executive Web Developer',
    company: 'CIPL (Corporate Infocom Private Limited)',
    points: [
      <>
        Develop custom Shopify Online Store 2.0 themes for <ProjectLink slug='o2-farms'>O2 Farms</ProjectLink>,{' '}
        <ProjectLink slug='why-not-natural'>Why not Natural</ProjectLink> and{' '}
        <ProjectLink slug='masala-store'>Masala Store</ProjectLink>, with sections store owners can edit.
      </>,
      <>
        Build WordPress websites for <ProjectLink slug='dreamland-banquet'>Dreamland Banquet</ProjectLink>,{' '}
        <ProjectLink slug='mulyam'>Mulyam</ProjectLink>,{' '}
        <ProjectLink slug='velocrix-cricket-academy'>Velocrix Cricket Academy</ProjectLink> and{' '}
        <ProjectLink slug='avnika'>Avnika</ProjectLink>, using custom themes, a custom plugin and Elementor.
      </>,
      'Worked on an interactive 3D version of the Velocrix website with Three.js.',
    ],
  },
  {
    period: 'February 2026 – September 2026',
    role: 'PHP Laravel Developer',
    company: 'Bizwoke Nova',
    points: [
      'Developed and maintained backend features for ArnNuts, an e-commerce platform, using Laravel and MySQL.',
      'Worked on an SEO Analytics Tool and integrated SerpAPI for real-time keyword ranking data.',
      'Implemented automated background jobs with Laravel Queues and Scheduler to keep SEO data updated.',
      'Gained practical exposure to scalable backend systems, debugging, and deployment workflows.',
    ],
  },
  {
    period: 'July 2024 – September 2024',
    role: 'Client-Side Developer Intern',
    company: 'SoftPro India',
    points: [
      'Built web applications using Django and SQLite3 with CRUD operations in a School Management System, and implemented authentication features for secure user management.',
    ],
  },
  {
    period: 'April 2024 – May 2025',
    role: 'Machine Learning Training',
    company: 'Internshala',
    points: [
      'Completed certified training covering Python, data visualization, and supervised learning fundamentals.',
      'Worked with practical ML concepts and scored 66% in the final assessment.',
    ],
  },
]

const Experience = () => {
  return (
    <section id='experience' className='px-4 sm:px-5 md:px-8 lg:px-10'>
      <SectionHeading title='One year across web, backend and mobile'>
        I have worked on Shopify stores, WordPress websites, e-commerce backends and SEO tooling, and trained
        in machine learning.
      </SectionHeading>

      {/* A brass rod, like the lamp's, joins the jobs. */}
      <ol className='rod mt-10 space-y-6'>
        {jobs.map((job) => (
          <li key={job.company} className='rod-joint'>
            <div className='rise slab rounded-2xl p-5 md:p-7'>
              <p className='text-sm leading-6 tabular-nums text-muted'>{job.period}</p>
              <h3 className='mt-1 text-lg font-semibold leading-7 text-text'>{job.role}</h3>
              <p className='text-[15px] leading-6 text-soft'>{job.company}</p>
              <ul className='mt-3 max-w-[52rem] list-disc space-y-2 pl-4 text-[15px] leading-6 text-soft marker:text-muted'>
                {job.points.map((point, index) => <li key={index}>{point}</li>)}
              </ul>
            </div>
          </li>
        ))}
      </ol>
    </section>
  )
}

export default Experience
