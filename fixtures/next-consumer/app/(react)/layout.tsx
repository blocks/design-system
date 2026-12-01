import type { ReactNode } from 'react'
// A React consumer: one stylesheet for tokens and components.
import '@blocks/design-system/styles.css'
import '@blocks/design-system/fonts/geist.css'
import '@blocks/design-system/reset.css'

export const metadata = { title: 'Packed consumer · Station' }

export default function ReactLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
