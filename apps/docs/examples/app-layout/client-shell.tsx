'use client'

// The same shell from client-authored code, with June's dot API.
import { AppLayout, SidebarToggle } from '@blocks/design-system'
import type { ReactNode } from 'react'

export function ClientShell({ nav, children }: { nav: ReactNode; children: ReactNode }) {
  return (
    <AppLayout.Provider defaultSidebarOpen={false}>
      <AppLayout.Root>
        <AppLayout.TopBar>
          <SidebarToggle />
        </AppLayout.TopBar>
        <AppLayout.Content>
          <AppLayout.Sidebar>{nav}</AppLayout.Sidebar>
          <AppLayout.Main>{children}</AppLayout.Main>
        </AppLayout.Content>
      </AppLayout.Root>
    </AppLayout.Provider>
  )
}
