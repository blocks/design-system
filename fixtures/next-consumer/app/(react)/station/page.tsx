// A Server Component: no client directive in this module.
import { Body, Box, Heading, Tabs, TabsList, TabsPanel, TabsTab } from '@blocks/design-system'
import type { ReactNode } from 'react'
import { StationUnits } from './units'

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
        <Heading as="h1" id="station-title" fontSize="xxl">
          Station
        </Heading>
        <Body margin="none">Mount Hood, 5,370 ft. Snow depth 84 in.</Body>
        <Tabs defaultValue="summary">
          <TabsList aria-label="Station views">
            <TabsTab value="summary">Summary</TabsTab>
            <TabsTab value="history">History</TabsTab>
          </TabsList>
          <TabsPanel value="summary">Current conditions</TabsPanel>
          <TabsPanel value="history">Past observations</TabsPanel>
        </Tabs>
        <StationUnits />
      </Box>
    </main>
  )
}
