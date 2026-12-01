'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useState } from 'react'
import { nav } from '../app/nav'

const headingId = (title: string) => `nav-${title.toLowerCase().replaceAll(' ', '-')}`

/** The docs sidebar. Below 48rem it collapses behind a Menu button. */
export function SiteNav() {
  const pathname = usePathname()
  // The menu is open for the page it was opened on, so following a link closes it.
  const [openOn, setOpenOn] = useState<string | null>(null)
  const open = openOn === pathname

  return (
    <div className="site-nav" data-open={open || undefined}>
      <button
        type="button"
        className="site-nav-toggle"
        aria-expanded={open}
        aria-controls="site-nav"
        onClick={() => setOpenOn(open ? null : pathname)}
      >
        Menu
      </button>
      <nav id="site-nav" aria-label="Documentation">
        {nav.map((section) => (
          <section key={section.title} aria-labelledby={headingId(section.title)}>
            <h2 id={headingId(section.title)}>{section.title}</h2>
            <ul>
              {section.items.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} aria-current={item.href === pathname ? 'page' : undefined}>
                    {item.title}
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </nav>
    </div>
  )
}
