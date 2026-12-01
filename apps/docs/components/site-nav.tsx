'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useState } from 'react'
import { nav } from '../app/nav'

/** The docs sidebar. Below 48rem it collapses behind a Menu button. */
export function SiteNav() {
  const pathname = usePathname()
  const [open, setOpen] = useState(false)

  // Following a link closes the menu on phones.
  useEffect(() => setOpen(false), [pathname])

  return (
    <div className="site-nav" data-open={open || undefined}>
      <button
        type="button"
        className="site-nav-toggle"
        aria-expanded={open}
        aria-controls="site-nav"
        onClick={() => setOpen((value) => !value)}
      >
        Menu
      </button>
      <nav id="site-nav" aria-label="Documentation">
        {nav.map((section) => (
          <section key={section.title} aria-labelledby={`nav-${section.title}`}>
            <h2 id={`nav-${section.title}`}>{section.title}</h2>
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
