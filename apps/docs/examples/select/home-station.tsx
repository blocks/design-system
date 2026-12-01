'use client'

import { Box, Button, Select, Stack } from '@blocks/design-system'
import { useState } from 'react'

const items = [
  { value: 'mount-hood', label: 'Mount Hood' },
  { value: 'stevens-pass', label: 'Stevens Pass' },
  { value: 'alta', label: 'Alta' },
  { value: 'big-sky', label: 'Big Sky' },
]

// The panel forces a dark theme. The list mounts inside the panel (not in
// document.body), so it inherits that theme.
export default function HomeStation() {
  const [panel, setPanel] = useState<HTMLElement | null>(null)
  return (
    <Box as="section" ref={setPanel} data-ds-theme="dark" aria-label="Station settings" padding="lg" backgroundColor="bg" color="text">
      <Stack as="form" action="/components/select" method="get" gap="sm" aria-label="Home station">
        <Select name="station" items={items} defaultValue="mount-hood">
          <Select.Label>Home station</Select.Label>
          <Select.Trigger />
          <Select.Content container={panel}>
            <Select.Group>
              <Select.GroupLabel>Pacific Northwest</Select.GroupLabel>
              <Select.Item value="mount-hood">Mount Hood</Select.Item>
              <Select.Item value="stevens-pass">Stevens Pass</Select.Item>
            </Select.Group>
            <Select.Separator />
            <Select.Group>
              <Select.GroupLabel>Rockies</Select.GroupLabel>
              <Select.Item value="alta">Alta</Select.Item>
              <Select.Item value="big-sky" disabled>
                Big Sky (offline)
              </Select.Item>
            </Select.Group>
          </Select.Content>
        </Select>
        <div>
          <Button type="submit" variant="primary">
            Save home station
          </Button>
        </div>
      </Stack>
    </Box>
  )
}
