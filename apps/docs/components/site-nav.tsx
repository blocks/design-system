'use client'

import { NavList } from '@blocks/design-system'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useState } from 'react'
import { nav } from '../app/nav'

/** The docs sidebar, a NavList. Below 48rem it collapses behind a Menu button. */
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
      <NavList aria-label="Documentation" id="site-nav">
        {nav.map((section) => (
          <NavList.Section key={section.title} title={section.title}>
            {section.items?.map((item) => (
              <NavList.Item key={item.href} as={Link} href={item.href} active={item.href === pathname}>
                {item.title}
              </NavList.Item>
            ))}
            {section.groups?.map((group) => (
              <NavList.Group key={group.title} title={group.title}>
                {group.items.map((item) => (
                  <NavList.Item key={item.href} as={Link} href={item.href} active={item.href === pathname}>
                    {item.title}
                  </NavList.Item>
                ))}
              </NavList.Group>
            ))}
          </NavList.Section>
        ))}
      </NavList>
    </div>
  )
}
