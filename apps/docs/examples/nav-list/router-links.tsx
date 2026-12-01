'use client'

import { NavList } from '@blocks/design-system'
import NextLink from 'next/link'
import { usePathname } from 'next/navigation'

const pages = [
  { title: 'Tabs', href: '/components/tabs' },
  { title: 'NavList', href: '/components/nav-list' },
]

// Client-authored: the dot API, next/link items, active from the router.
export default function RouterLinks() {
  const pathname = usePathname()
  return (
    <NavList aria-label="Navigation components">
      <NavList.Group title="Navigation" defaultOpen>
        {pages.map((page) => (
          <NavList.Item key={page.href} as={NextLink} href={page.href} active={page.href === pathname}>
            {page.title}
          </NavList.Item>
        ))}
      </NavList.Group>
    </NavList>
  )
}
