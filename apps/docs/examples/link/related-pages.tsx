import { Link, Stack } from '@blocks/design-system'
import NextLink from 'next/link'

export default function RelatedPages() {
  return (
    <Stack as="nav" aria-label="Related pages" gap="xs">
      {/* A native anchor: a full page load. */}
      <Link href="/components/box">Box, with a native link</Link>
      {/* next/link as the host: client-side navigation, same styles. */}
      <Link as={NextLink} href="/components/grid">
        Grid, with next/link
      </Link>
    </Stack>
  )
}
