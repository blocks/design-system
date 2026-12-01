// app/layout.tsx in a Next app: a Server Component composing the named parts.
import {
  AppLayoutContent,
  AppLayoutMain,
  AppLayoutProvider,
  AppLayoutRoot,
  AppLayoutSidebar,
  AppLayoutTopBar,
  Link,
  NavList,
  NavListItem,
  SidebarToggle,
} from '@blocks/design-system'
import type { ReactNode } from 'react'

export default function BoardLayout({ children }: { children: ReactNode }) {
  return (
    <AppLayoutProvider>
      <AppLayoutRoot>
        <AppLayoutTopBar>
          <SidebarToggle />
          <Link href="/">Board</Link>
        </AppLayoutTopBar>
        <AppLayoutContent>
          <AppLayoutSidebar>
            <NavList aria-label="Boards">
              <NavListItem href="/boards/launch">Launch</NavListItem>
              <NavListItem href="/boards/roadmap">Roadmap</NavListItem>
            </NavList>
          </AppLayoutSidebar>
          <AppLayoutMain id="main">{children}</AppLayoutMain>
        </AppLayoutContent>
      </AppLayoutRoot>
    </AppLayoutProvider>
  )
}
