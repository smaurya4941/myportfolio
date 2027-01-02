import { RiCloseLine, RiMenu2Line } from '@remixicon/react'
import React, { useState } from 'react'
import NavGlass from './NavGlass'

const navItems = [
  { label: 'Projects', href: '#projects' },
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Experience', href: '#experience' },
  { label: 'Certifications', href: '#certificates' },
  { label: 'Contact', href: '#contact' },
]

const resume = { href: '/myresume.pdf', download: 'Sachin-Maurya-Resume.pdf' }
const linkClass = 'block rounded-lg px-3 py-2.5 transition-colors hover:bg-white/5 hover:text-text lg:py-1.5'

const NavBar = () => {
  const [menu, setMenu] = useState(false)

  return (
    <nav
      aria-label='Main'
      className='sticky top-3 z-40 mx-auto mt-3 flex h-14 w-[calc(100%-1.5rem)] max-w-[77rem] items-center justify-between rounded-full border border-line px-4 sm:w-[calc(100%-2.5rem)] sm:px-5 md:mt-4 md:px-8 lg:w-[calc(100%-3rem)] lg:px-10'
    >
      <NavGlass />
      <a href='#home' className='whitespace-nowrap text-lg font-semibold text-text'>Sachin Maurya</a>

      <ul
        id='nav-menu'
        className={`${menu ? 'flex' : 'hidden'} nav-menu absolute inset-x-0 top-[calc(100%+0.5rem)] flex-col gap-1 rounded-2xl border border-line p-3 text-[15px] font-medium text-soft lg:static lg:flex lg:flex-row lg:items-center lg:border-none lg:p-0 lg:text-sm`}
      >
        {navItems.map((item) => (
          <li key={item.label}>
            <a href={item.href} className={linkClass} onClick={() => setMenu(false)}>{item.label}</a>
          </li>
        ))}
        <li className='lg:hidden'>
          <a {...resume} className={linkClass} onClick={() => setMenu(false)}>Resume</a>
        </li>
      </ul>

      <a
        {...resume}
        className='hidden h-9 items-center rounded-[10px] border border-line bg-raised px-4 text-sm font-medium text-text transition-colors hover:bg-[#1e2f49] lg:inline-flex'
      >
        Resume
      </a>

      <button
        type='button'
        aria-label={menu ? 'Close menu' : 'Open menu'}
        aria-expanded={menu}
        aria-controls='nav-menu'
        className='-mr-2 flex h-11 w-11 cursor-pointer items-center justify-center rounded-lg text-text lg:hidden'
        onClick={() => setMenu(!menu)}
      >
        {menu ? <RiCloseLine size={24} /> : <RiMenu2Line size={24} />}
      </button>
    </nav>
  )
}

export default NavBar
