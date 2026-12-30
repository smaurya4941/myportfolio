import React from 'react'
import {
  SiDjango, SiDocker, SiFirebase, SiFlutter, SiJavascript, SiLaravel,
  SiMongodb, SiMysql, SiNestjs, SiNextdotjs, SiPhp, SiPostgresql,
  SiPython, SiReact, SiShopify, SiTailwindcss, SiTypescript, SiWordpress,
} from 'react-icons/si'

const techStack = [
  { icon: <SiLaravel color='#FF2D20' size={28} />, name: 'Laravel' },
  { icon: <SiPhp color='#777BB4' size={28} />, name: 'PHP' },
  { icon: <SiNextdotjs color='#FFFFFF' size={28} />, name: 'Next.js' },
  { icon: <SiReact color='#61DAFB' size={28} />, name: 'React & React Native' },
  { icon: <SiNestjs color='#E0234E' size={28} />, name: 'NestJS' },
  { icon: <SiTypescript color='#3178C6' size={28} />, name: 'TypeScript' },
  { icon: <SiJavascript color='#F7DF1E' size={28} />, name: 'JavaScript' },
  { icon: <SiTailwindcss color='#38BDF8' size={28} />, name: 'Tailwind CSS' },
  { icon: <SiFlutter color='#54C5F8' size={28} />, name: 'Flutter' },
  { icon: <SiFirebase color='#FFCA28' size={28} />, name: 'Firebase' },
  { icon: <SiShopify color='#95BF47' size={28} />, name: 'Shopify' },
  { icon: <SiWordpress color='#4AA3CF' size={28} />, name: 'WordPress' },
  { icon: <SiMysql color='#5C9CC5' size={28} />, name: 'MySQL' },
  { icon: <SiPostgresql color='#6A9FD0' size={28} />, name: 'PostgreSQL' },
  { icon: <SiMongodb color='#47A248' size={28} />, name: 'MongoDB' },
  { icon: <SiDocker color='#2496ED' size={28} />, name: 'Docker' },
  { icon: <SiPython color='#FFD43B' size={28} />, name: 'Python' },
  { icon: <SiDjango color='#44B78B' size={28} />, name: 'Django' },
]

// Opens the project's details dialog (see Projects.jsx).
const ProjectLink = ({ slug, children }) => (
  <a
    href={`#project/${slug}`}
    className='font-semibold text-white underline decoration-white/30 underline-offset-4 transition hover:text-[var(--color-accent)]'
  >
    {children}
  </a>
)

const Experience = () => {
  return (
    <section id='experience' className='rounded-[1.75rem] border border-[var(--color-border)] bg-[var(--color-surface)] p-5 shadow-[0_22px_70px_rgba(0,0,0,0.22)] md:p-7'>
      <div className='grid gap-6 lg:grid-cols-[0.95fr_1.05fr]'>
        <div>
          <p className='text-xs font-bold uppercase tracking-[0.2em] text-[var(--color-accent)]'>Experience</p>
          <h2 className='mt-2 font-[family-name:var(--font-display)] text-[1.9rem] leading-tight text-white sm:text-[2.2rem]'>One year of experience across web, backend and mobile development.</h2>
          <p className='mt-3 max-w-xl text-sm leading-7 text-[var(--color-muted)]'>
            I have worked on Shopify stores, WordPress websites, e-commerce backends and SEO tooling, and trained in machine learning.
            Beyond these roles, I have built web platforms and mobile apps, which you can explore in
            the <a href='#projects' className='font-semibold text-[var(--color-accent)] underline underline-offset-4 hover:text-[#ffc779]'>projects section</a>.
          </p>

          <div className='mt-5 space-y-3'>
            <div className='rounded-[1.2rem] border border-white/10 bg-[rgba(255,255,255,0.03)] p-4'>
              <p className='text-[11px] font-bold uppercase tracking-[0.14em] text-[var(--color-accent)]'>September 2026 - Present</p>
              <h3 className='mt-1.5 text-xl font-bold text-white'>CIPL (Corporate Infocom Private Limited) | Senior Executive Web Developer</h3>
              <ul className='mt-3 space-y-1.5 text-sm leading-6 text-[var(--color-muted)]'>
                <li>
                  Develop custom Shopify Online Store 2.0 themes for <ProjectLink slug='o2-farms'>O2 Farms</ProjectLink>,{' '}
                  <ProjectLink slug='why-not-natural'>Why not Natural</ProjectLink> and{' '}
                  <ProjectLink slug='masala-store'>Masala Store</ProjectLink>, with sections store owners can edit.
                </li>
                <li>
                  Build WordPress websites for <ProjectLink slug='dreamland-banquet'>Dreamland Banquet</ProjectLink>,{' '}
                  <ProjectLink slug='mulyam'>Mulyam</ProjectLink>,{' '}
                  <ProjectLink slug='velocrix-cricket-academy'>Velocrix Cricket Academy</ProjectLink> and{' '}
                  <ProjectLink slug='avnika'>Avnika</ProjectLink>, using custom themes, a custom plugin and Elementor.
                </li>
                <li>Worked on an interactive 3D version of the Velocrix website with Three.js.</li>
              </ul>
            </div>

            <div className='rounded-[1.2rem] border border-white/10 bg-[rgba(255,255,255,0.03)] p-4'>
              <div className='flex flex-col gap-4'>
                <div>
                  <p className='text-[11px] font-bold uppercase tracking-[0.14em] text-[var(--color-accent)]'>February 2026 - September 2026</p>
                  <h3 className='mt-1.5 text-xl font-bold text-white'>Bizwoke Nova | PHP Laravel Developer</h3>
                </div>
                <ul className='space-y-1.5 text-sm leading-6 text-[var(--color-muted)]'>
                  <li>Developed and maintained backend features for ArnNuts, an e-commerce platform, using Laravel and MySQL.</li>
                  <li>Worked on an SEO Analytics Tool and integrated SerpAPI for real-time keyword ranking data.</li>
                  <li>Implemented automated background jobs with Laravel Queues and Scheduler to keep SEO data updated.</li>
                  <li>Gained practical exposure to scalable backend systems, debugging, and deployment workflows.</li>
                </ul>
              </div>
            </div>

            <div className='rounded-[1.2rem] border border-white/10 bg-[rgba(255,255,255,0.03)] p-4'>
              <div className='flex flex-col gap-4 sm:flex-row sm:items-center'>
               
                <div>
                  <p className='text-[11px] font-bold uppercase tracking-[0.14em] text-[var(--color-accent)]'>July 2024 - September 2024</p>
                  <h3 className='mt-1.5 text-xl font-bold text-white'>SoftPro India | Client-Side Developer Intern</h3>
                  <p className='mt-1.5 text-sm leading-6 text-[var(--color-muted)]'>
                    Built web applications using Django and SQLite3 with CRUD operations in a School Management System,
                    and implemented authentication features for secure user management.
                  </p>
                </div>
              </div>
            </div>

            <div className='rounded-[1.2rem] border border-white/10 bg-[rgba(255,255,255,0.03)] p-4'>
              <div className='flex flex-col gap-4'>
                <div>
                  <p className='text-[11px] font-bold uppercase tracking-[0.14em] text-[var(--color-accent)]'>April 2024 - May 2025</p>
                  <h3 className='mt-1.5 text-xl font-bold text-white'>Machine Learning Training | Internshala</h3>
                </div>
                <ul className='space-y-1.5 text-sm leading-6 text-[var(--color-muted)]'>
                  <li>Completed certified training covering Python, data visualization, and supervised learning fundamentals.</li>
                  <li>Worked with practical ML concepts and scored 66% in the final assessment.</li>
                </ul>
              </div>
            </div>
          </div>
        </div>

        <div>
          <div className='grid gap-3 sm:grid-cols-2'>
            {techStack.map((item) => (
              <div
                key={item.name}
                className='flex items-center gap-3 rounded-[1.1rem] border border-white/10 bg-[rgba(255,255,255,0.03)] p-3.5 transition hover:-translate-y-1 hover:bg-[rgba(255,255,255,0.05)]'
              >
                <div className='flex h-10 w-10 items-center justify-center rounded-xl bg-[rgba(255,255,255,0.04)]'>
                  {item.icon}
                </div>
                <span className='text-sm font-semibold text-white'>{item.name}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default Experience
