'use client'

import { Body, Button, Stack, useAppLayout } from '@blocks/design-system'

// This page sits inside the docs' own AppLayout, so this reads and drives it.
export default function SidebarState() {
  const { isSidebarOpen, isDrawer, setSidebarOpen } = useAppLayout()
  return (
    <Stack gap="sm" align="start">
      <Body margin="none" role="status" aria-label="Docs sidebar state">
        The docs sidebar is {isSidebarOpen ? 'open' : 'closed'}
        {isDrawer ? ', as a drawer on this narrow screen' : ''}.
      </Body>
      <Button type="button" onClick={() => setSidebarOpen(!isSidebarOpen)}>
        {isSidebarOpen ? 'Close' : 'Open'} the docs sidebar
      </Button>
    </Stack>
  )
}
