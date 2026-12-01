// A Server Component: no client directive in this module.
import { Box } from '@blocks/design-system'
import type { ReactNode } from 'react'

/**
 * A server-local component passed to Box as its host. A function can't cross
 * into a Client Component, so this only renders if Box stays on the server.
 */
function StationArticle({ className, children }: { className?: string; children?: ReactNode }) {
  return (
    <article aria-labelledby="station-title" className={className} data-host="station-article">
      {children}
    </article>
  )
}

export default function Station() {
  return (
    <main>
      <Box as={StationArticle} padding="lg" display="flex" flexDirection="column" gap="md">
        <h1 id="station-title">Station</h1>
        <p>Mount Hood, 5,370 ft. Snow depth 84 in.</p>
      </Box>
    </main>
  )
}
