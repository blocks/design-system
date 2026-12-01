// A Server Component: the named NavList parts with native links.
import { NavList, NavListGroup, NavListItem, NavListSection } from '@blocks/design-system'

export default function StationNav() {
  return (
    <NavList aria-label="Station pages">
      <NavListSection title="Mount Hood">
        <NavListItem href="#overview" active>
          Overview
        </NavListItem>
        <NavListItem href="#history">History</NavListItem>
      </NavListSection>
      <NavListSection title="Data">
        <NavListGroup title="Charts">
          <NavListItem href="#chart-depth">Snow depth</NavListItem>
          <NavListItem href="#chart-swe">Water equivalent</NavListItem>
        </NavListGroup>
      </NavListSection>
    </NavList>
  )
}
