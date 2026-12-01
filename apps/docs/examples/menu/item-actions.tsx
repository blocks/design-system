'use client'

import { Body, Button, Menu, Stack } from '@blocks/design-system'
import { useState } from 'react'

export default function ItemActions() {
  const [sort, setSort] = useState('newest')
  const [showDone, setShowDone] = useState(true)
  const [copies, setCopies] = useState(0)

  return (
    <Stack gap="sm" align="start">
      <Menu>
        <Menu.Trigger render={<Button type="button" />}>Item actions</Menu.Trigger>
        <Menu.Content>
          <Menu.Item onClick={() => setCopies((count) => count + 1)}>Duplicate</Menu.Item>
          <Menu.Item disabled>Move to another board</Menu.Item>
          <Menu.LinkItem href="#item-page">Open item page</Menu.LinkItem>
          <Menu.Separator />
          <Menu.Group>
            <Menu.GroupLabel>Sort by</Menu.GroupLabel>
            <Menu.RadioGroup value={sort} onValueChange={(value) => setSort(String(value))}>
              <Menu.RadioItem value="newest">Newest</Menu.RadioItem>
              <Menu.RadioItem value="oldest">Oldest</Menu.RadioItem>
              <Menu.RadioItem value="name">Name</Menu.RadioItem>
            </Menu.RadioGroup>
          </Menu.Group>
          <Menu.Separator />
          <Menu.CheckboxItem checked={showDone} onCheckedChange={setShowDone}>
            Show done items
          </Menu.CheckboxItem>
        </Menu.Content>
      </Menu>
      <Body margin="none" role="status" aria-label="Board view">
        Sorted by {sort} · {showDone ? 'showing' : 'hiding'} done items · {copies} {copies === 1 ? 'copy' : 'copies'}
      </Body>
    </Stack>
  )
}
