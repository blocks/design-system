'use client'

import { Box, Sidebar } from '@blocks/design-system'
import { useState } from 'react'

const views = ['Inbox', 'Assigned to me', 'Done']

// Buttons switch views in place; links (as above) go to other pages.
export default function SidebarButtons() {
  const [view, setView] = useState(views[0])
  return (
    <Box as="nav" aria-label="Item views" maxWidth="sm" border="default">
      <Sidebar.Root>
        <Sidebar.Section>
          {views.map((name) => (
            <Sidebar.Item key={name} type="button" active={name === view} aria-pressed={name === view} onClick={() => setView(name)}>
              {name}
            </Sidebar.Item>
          ))}
        </Sidebar.Section>
      </Sidebar.Root>
    </Box>
  )
}
