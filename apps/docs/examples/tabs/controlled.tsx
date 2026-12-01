'use client'

import { Box, Tabs } from '@blocks/design-system'
import { useState } from 'react'

export default function Controlled() {
  const [view, setView] = useState<string>('open')
  return (
    <Box display="flex" flexDirection="column" gap="md">
      <Tabs value={view} onValueChange={(value) => setView(String(value))}>
        <Tabs.List aria-label="Item filters">
          <Tabs.Tab value="open">Open</Tabs.Tab>
          <Tabs.Tab value="done">Done</Tabs.Tab>
        </Tabs.List>
        <Tabs.Panel value="open">Seven open items</Tabs.Panel>
        <Tabs.Panel value="done">Five finished items</Tabs.Panel>
      </Tabs>
      <Box display="flex" gap="sm" alignItems="center">
        <Box as="button" type="button" padding="xs" border="default" onClick={() => setView('done')}>
          Show finished items
        </Box>
        <span>Current filter: {view}</span>
      </Box>
    </Box>
  )
}
