import { Box } from '@blocks/design-system'
import Link from 'next/link'

// Any component that accepts className works as the host. Box keeps the
// component's own props, such as next/link's href, fully typed.
export default function AsComponent() {
  return (
    <Box as={Link} href="/components/box#refs" padding="sm" border="accent" display="inline-block">
      Jump to refs with next/link
    </Box>
  )
}
