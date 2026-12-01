// app/layout.tsx: render the Toaster once, next to the page.
import { Toaster } from '@blocks/design-system'
import '@blocks/design-system/styles.css'
import type { ReactNode } from 'react'

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>
        {children}
        <Toaster />
      </body>
    </html>
  )
}
