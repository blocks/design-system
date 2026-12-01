import { Toaster } from '@blocks/design-system'
import type { Metadata } from 'next'
import Link from 'next/link'
import type { ReactNode } from 'react'
import { Pager } from '../../components/pager'
import { SiteNav } from '../../components/site-nav'
import { SourceLink } from '../../components/source-link'
import '@blocks/design-system/styles.css'
import '../globals.css'

export const metadata: Metadata = {
  title: { default: 'Blocks Design System', template: '%s · Blocks Design System' },
  description: 'React components, design tokens and CSS for Blocks products.',
}

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>
        <a className="skip-link" href="#main">
          Skip to content
        </a>
        <header className="site-header">
          <Link className="site-title" href="/">
            Blocks Design System
          </Link>
          <SourceLink />
        </header>
        <div className="site-body">
          <SiteNav />
          <main id="main" tabIndex={-1}>
            {children}
            <Pager />
          </main>
        </div>
        <Toaster />
      </body>
    </html>
  )
}
