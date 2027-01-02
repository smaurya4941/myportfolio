import React from 'react'
import { RiGithubFill, RiLinkedinFill, RiMailLine, RiPhoneLine } from '@remixicon/react'
import { TbBrandLeetcode } from 'react-icons/tb'
import { SiGeeksforgeeks } from 'react-icons/si'
import ContactForm from '../ContactForm/ContactForm'
import PourScroll from '../PourScroll/PourScroll'

const contacts = [
  { icon: RiPhoneLine, label: '+91-7084110492', href: 'tel:+917084110492' },
  { icon: RiMailLine, label: 'sachinmaurya4941@gmail.com', href: 'mailto:sachinmaurya4941@gmail.com' },
  { icon: RiGithubFill, label: 'github.com/smaurya4941', href: 'https://github.com/smaurya4941' },
  { icon: RiLinkedinFill, label: 'linkedin.com/in/smaurya4941', href: 'https://www.linkedin.com/in/smaurya4941/' },
  { icon: TbBrandLeetcode, label: 'leetcode.com/u/smaurya4941', href: 'https://leetcode.com/u/smaurya4941/' },
  { icon: SiGeeksforgeeks, label: 'geeksforgeeks.org/user/smaurya4941', href: 'https://www.geeksforgeeks.org/user/smaurya4941/' },
]

const Footer = () => {
  return (
    <section
      id='contact'
      className='relative isolate grid gap-12 rounded-[20px] border border-line bg-card px-4 pb-16 pt-10 sm:px-5 md:grid-cols-2 md:px-8 md:pt-12 lg:gap-16 lg:px-10'
    >
      <PourScroll />
      <div>
        <h2 className='max-w-[18ch] font-display text-[1.75rem] font-medium leading-[1.15] text-text sm:text-4xl'>
          Have a project or a developer role in mind?
        </h2>
        <p className='mt-4 max-w-[30rem] text-[15px] leading-6 text-soft'>
          Send me a message, or reach me on any of these. I usually respond to relevant opportunities,
          collaboration requests and project inquiries.
        </p>

        <ul className='mt-8 space-y-1'>
          {contacts.map(({ icon, label, href }) => {
            const Icon = icon
            return (
            <li key={href}>
              <a
                href={href}
                {...(href.startsWith('https') && { target: '_blank', rel: 'noreferrer' })}
                className='-mx-3 flex min-h-11 items-center gap-2.5 rounded-[10px] px-3 text-[15px] text-text transition-colors hover:bg-white/5'
              >
                <Icon size={18} className='shrink-0 text-soft' aria-hidden='true' />
                <span className='min-w-0 break-words'>{label}</span>
              </a>
            </li>
            )
          })}
        </ul>
      </div>

      <ContactForm />
    </section>
  )
}

export default Footer
