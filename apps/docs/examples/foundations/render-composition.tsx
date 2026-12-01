'use client'

import { Button, Menu, Popover, Stack } from '@blocks/design-system'

// `render` gives a Base UI part another element; here each trigger is a Button.
export default function RenderComposition() {
  return (
    <Stack direction="row" gap="sm">
      <Menu>
        <Menu.Trigger render={<Button type="button" />}>Station actions</Menu.Trigger>
        <Menu.Content>
          <Menu.Item>Resync</Menu.Item>
        </Menu.Content>
      </Menu>
      <Popover>
        <Popover.Trigger render={<Button type="button" variant="ghost" />}>Station notes</Popover.Trigger>
        <Popover.Content>
          <Popover.Title>Notes</Popover.Title>
          <Popover.Description>Pillow replaced in 2024.</Popover.Description>
        </Popover.Content>
      </Popover>
    </Stack>
  )
}
