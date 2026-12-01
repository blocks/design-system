// A Server Component: named parts with link items only (no handlers needed).
import { Button, Menu, MenuContent, MenuGroup, MenuGroupLabel, MenuLinkItem, MenuSeparator, MenuTrigger } from '@blocks/design-system'

export default function NamedParts() {
  return (
    <Menu>
      <MenuTrigger render={<Button type="button" variant="ghost" />}>Export</MenuTrigger>
      <MenuContent>
        <MenuGroup>
          <MenuGroupLabel>This station</MenuGroupLabel>
          <MenuLinkItem href="#export-csv">Readings as CSV</MenuLinkItem>
          <MenuLinkItem href="#export-json">Readings as JSON</MenuLinkItem>
        </MenuGroup>
        <MenuSeparator />
        <MenuLinkItem href="#export-all">All stations…</MenuLinkItem>
      </MenuContent>
    </Menu>
  )
}
