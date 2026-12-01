'use client'

import { Box, Button, Popover, Stack } from '@blocks/design-system'
import { useState } from 'react'

const stations = [
  { id: 'mount-hood', name: 'Mount Hood', detail: 'Snow pillow at 5,370 ft, reporting hourly.' },
  { id: 'alta', name: 'Alta', detail: 'Snow pillow at 8,760 ft, reporting every 15 minutes.' },
]

// The list forces a dark theme; each popover mounts inside it.
export default function StationDetails() {
  const [panel, setPanel] = useState<HTMLElement | null>(null)
  return (
    <Box as="section" ref={setPanel} data-ds-theme="dark" aria-label="Stations" padding="md" backgroundColor="bg" color="text">
      <Stack as="ul" gap="sm" margin="none" padding="none">
        {stations.map((station) => (
          <Stack as="li" key={station.id} direction="row" justify="space-between" align="center" dangerouslySetStyle={{ listStyle: 'none' }}>
            <span>{station.name}</span>
            <Popover>
              <Popover.Trigger render={<Button type="button" size="sm" variant="ghost" />}>{station.name} details</Popover.Trigger>
              <Popover.Content container={panel} side="bottom" align="end">
                <Popover.Title>{station.name}</Popover.Title>
                <Popover.Description>{station.detail}</Popover.Description>
                <Popover.Close render={<Button type="button" size="sm" />}>Done</Popover.Close>
              </Popover.Content>
            </Popover>
          </Stack>
        ))}
      </Stack>
    </Box>
  )
}
