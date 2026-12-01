import type { ReactNode } from 'react'
// A CSS-only consumer, like Board: tokens, optional Geist, optional reset.
import '@blocks/design-system/tokens.css'
import '@blocks/design-system/fonts/geist.css'
import '@blocks/design-system/reset.css'
import '../app.css'

export const metadata = { title: 'Packed consumer' }

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
