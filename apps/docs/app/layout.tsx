import type { Metadata } from 'next'
import Link from 'next/link'
import type { ReactNode } from 'react'
import './globals.css'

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
        </header>
        <div className="site-body">
          <nav className="site-nav" aria-label="Documentation">
            <ul>
              <li>
                <Link href="/getting-started/installation">Installation</Link>
              </li>
            </ul>
          </nav>
          <main id="main" tabIndex={-1}>
            {children}
          </main>
        </div>
      </body>
    </html>
  )
}
