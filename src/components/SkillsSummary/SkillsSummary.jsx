import React from 'react'
import {
  SiDjango, SiDocker, SiFirebase, SiFlutter, SiJavascript, SiLaravel,
  SiMongodb, SiMysql, SiNestjs, SiNextdotjs, SiPhp, SiPostgresql,
  SiPython, SiReact, SiShopify, SiTailwindcss, SiTypescript, SiWordpress,
} from 'react-icons/si'
import { TbApi } from 'react-icons/tb'
import SectionHeading from '../SectionHeading'

const mainSkills = [
  { icon: SiLaravel, color: '#FF2D20', name: 'Laravel' },
  { icon: SiNextdotjs, color: '#FFFFFF', name: 'Next.js' },
  { icon: SiReact, color: '#61DAFB', name: 'React' },
  { icon: SiReact, color: '#61DAFB', name: 'React Native' },
  { icon: SiFlutter, color: '#54C5F8', name: 'Flutter' },
  { icon: SiShopify, color: '#95BF47', name: 'Shopify' },
  { icon: SiWordpress, color: '#4AA3CF', name: 'WordPress' },
  { icon: SiNestjs, color: '#E0234E', name: 'NestJS' },
  { icon: SiPhp, color: '#777BB4', name: 'PHP' },
  { icon: SiTypescript, color: '#3178C6', name: 'TypeScript' },
  { icon: SiJavascript, color: '#F7DF1E', name: 'JavaScript' },
  { icon: SiTailwindcss, color: '#38BDF8', name: 'Tailwind CSS' },
  { icon: SiMysql, color: '#5C9CC5', name: 'MySQL' },
  { icon: SiPostgresql, color: '#6A9FD0', name: 'PostgreSQL' },
  { icon: SiMongodb, color: '#47A248', name: 'MongoDB' },
  { icon: SiFirebase, color: '#FFCA28', name: 'Firebase' },
  { icon: SiPython, color: '#FFD43B', name: 'Python' },
  { icon: SiDjango, color: '#44B78B', name: 'Django' },
  { icon: SiDocker, color: '#2496ED', name: 'Docker' },
  { icon: TbApi, color: '#ADBBCD', name: 'REST APIs' },
]

const skillGroups = [
  { title: 'Languages', items: ['PHP', 'TypeScript', 'JavaScript', 'Dart', 'Python', 'Java', 'SQL', 'Liquid', 'HTML', 'CSS'] },
  { title: 'Backend', items: ['Laravel', 'NestJS', 'REST APIs', 'Prisma', 'Filament', 'Livewire', 'Socket.IO', 'Django', 'DRF'] },
  { title: 'Frontend', items: ['Next.js', 'React', 'Tailwind CSS', 'Alpine.js', 'Blade', 'Framer Motion', 'Three.js', 'TanStack Query'] },
  { title: 'Mobile and databases', items: ['Flutter', 'React Native', 'MySQL', 'PostgreSQL', 'Supabase', 'MongoDB', 'SQLite3'] },
  { title: 'E-commerce and CMS', items: ['Shopify Online Store 2.0', 'WordPress themes', 'WordPress plugins', 'Elementor'] },
  { title: 'Integrations', items: ['Razorpay', 'WhatsApp Cloud API', 'Firebase', 'Firebase Cloud Messaging', 'Google Maps', 'Cloudinary', 'Claude API'] },
  { title: 'Tools', items: ['Git', 'GitHub Actions', 'Docker', 'PHPUnit', 'Playwright', 'Pytest', 'Hostinger', 'cPanel', 'Plesk', 'VS Code', 'XAMPP'] },
  { title: 'Machine learning and data', items: ['Scikit-learn', 'OpenCV', 'Streamlit', 'Pandas', 'NumPy', 'Matplotlib', 'Jupyter Notebook'] },
  { title: 'Core concepts', items: ['DSA', 'OOP', 'Operating Systems', 'Machine Learning', 'Web Development', 'Data Visualisation'] },
]

const SkillsSummary = () => {
  return (
    <section id='skills' className='px-4 sm:px-5 md:px-8 lg:px-10'>
      <SectionHeading title='Skills'>
        Most of my work uses Laravel, Next.js and React, with Flutter and React Native for mobile and Shopify
        or WordPress for client-managed sites.
      </SectionHeading>

      <ul className='mt-8 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-4 lg:grid-cols-5'>
        {mainSkills.map(({ icon, color, name }) => {
          const Icon = icon
          return (
            <li key={name} className='flex items-center gap-3 bg-card px-4 py-4 text-[15px] font-medium text-text md:px-5 md:py-5'>
              <Icon size={24} color={color} className='shrink-0' aria-hidden='true' />
              {name}
            </li>
          )
        })}
      </ul>

      <h3 className='mt-12 text-lg font-semibold text-text'>Everything I work with</h3>
      <dl className='mt-4 divide-y divide-line border-y border-line'>
        {skillGroups.map((group) => (
          <div key={group.title} className='grid gap-1 py-4 md:grid-cols-[14rem_1fr] md:gap-8'>
            <dt className='text-[15px] font-semibold leading-6 text-text'>{group.title}</dt>
            <dd className='text-[15px] leading-6 text-soft'>{group.items.join(', ')}</dd>
          </div>
        ))}
      </dl>
    </section>
  )
}

export default SkillsSummary
