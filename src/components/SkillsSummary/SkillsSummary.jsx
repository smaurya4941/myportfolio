import React from 'react'

const skillGroups = [
  {
    title: 'Languages',
    items: ['PHP', 'TypeScript', 'JavaScript', 'Dart', 'Python', 'Java', 'SQL', 'Liquid', 'HTML', 'CSS'],
  },
  {
    title: 'Backend',
    items: ['Laravel', 'NestJS', 'REST APIs', 'Prisma', 'Filament', 'Livewire', 'Socket.IO', 'Django', 'DRF'],
  },
  {
    title: 'Frontend',
    items: ['Next.js', 'React', 'Tailwind CSS', 'Alpine.js', 'Blade', 'Framer Motion', 'Three.js', 'TanStack Query'],
  },
  {
    title: 'Mobile & Databases',
    items: ['Flutter', 'React Native', 'MySQL', 'PostgreSQL', 'Supabase', 'MongoDB', 'SQLite3'],
  },
  {
    title: 'E-commerce & CMS',
    items: ['Shopify Online Store 2.0', 'WordPress themes', 'WordPress plugins', 'Elementor'],
  },
  {
    title: 'Integrations',
    items: ['Razorpay', 'WhatsApp Cloud API', 'Firebase Cloud Messaging', 'Google Maps', 'Cloudinary', 'Claude API'],
  },
  {
    title: 'Tools',
    items: ['Git', 'GitHub Actions', 'Docker', 'PHPUnit', 'Playwright', 'Pytest', 'Hostinger', 'cPanel', 'Plesk', 'VS Code', 'XAMPP'],
  },
  {
    title: 'Machine Learning & Data',
    items: ['Scikit-learn', 'OpenCV', 'Streamlit', 'Pandas', 'NumPy', 'Matplotlib', 'Jupyter Notebook'],
  },
  {
    title: 'Core Concepts',
    items: ['DSA', 'OOP', 'Operating Systems', 'Machine Learning', 'Web Development', 'Data Visualisation'],
  },
]

const SkillsSummary = () => {
  return (
    <section className='rounded-[1.75rem] border border-[var(--color-border)] bg-[var(--color-surface)] p-5 shadow-[0_22px_70px_rgba(0,0,0,0.22)] md:p-7'>
      <div className='flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between'>
        <div>
          <p className='text-xs font-bold uppercase tracking-[0.2em] text-[var(--color-accent)]'>Skills</p>
          <h2 className='mt-2 font-[family-name:var(--font-display)] text-[1.9rem] leading-tight text-white sm:text-[2.2rem]'>
            The tools I use across web, mobile and e-commerce.
          </h2>
        </div>
        <p className='max-w-lg text-sm leading-6 text-[var(--color-muted)]'>
          Most of my work uses Laravel, Next.js and React, with Flutter and React Native for mobile
          and Shopify or WordPress for client-managed sites.
        </p>
      </div>

      <div className='mt-6 grid gap-3 md:grid-cols-2 lg:grid-cols-3'>
        {skillGroups.map((group) => (
          <div key={group.title} className='rounded-[1.2rem] border border-white/10 bg-[rgba(255,255,255,0.03)] p-4'>
            <h3 className='text-base font-bold text-white'>{group.title}</h3>
            <ul className='mt-3 flex flex-wrap gap-2'>
              {group.items.map((item) => (
                <li
                  key={item}
                  className='rounded-full border border-[rgba(243,179,93,0.24)] bg-[rgba(243,179,93,0.08)] px-2.5 py-1 text-xs font-semibold text-[var(--color-accent)]'
                >
                  {item}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  )
}

export default SkillsSummary
