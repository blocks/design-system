import type { Metadata } from 'next'
import type { ReactNode } from 'react'
import '@blocks/design-system/tokens.css'
import '@blocks/design-system/fonts/geist.css'
import '@blocks/design-system/reset.css'

export const metadata: Metadata = {
  title: { default: 'Demo', template: '%s · Blocks Design System demo' },
  robots: { index: false },
}

/**
 * A separate root layout for pages that opt into the global reset and Geist.
 * Moving between root layouts reloads the page, so this CSS never reaches the
 * documentation pages.
 */
export default function DemoLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
