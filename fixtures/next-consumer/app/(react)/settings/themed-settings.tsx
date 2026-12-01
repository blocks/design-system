'use client'

import { Box, Button, Modal, Select, Stack } from '@blocks/design-system'
import { useState } from 'react'

const units = [
  { value: 'imperial', label: 'Inches' },
  { value: 'metric', label: 'Centimeters' },
]

// A dark panel whose overlays mount inside it to keep its theme.
export function ThemedSettings() {
  const [panel, setPanel] = useState<HTMLElement | null>(null)
  return (
    <Box as="section" ref={setPanel} data-ds-theme="dark" aria-label="Station settings" padding="lg" backgroundColor="bg" color="text">
      <Stack gap="md" align="start">
        <Select items={units} defaultValue="imperial">
          <Select.Label>Units</Select.Label>
          <Select.Trigger />
          <Select.Content container={panel}>
            {units.map((unit) => (
              <Select.Item key={unit.value} value={unit.value}>
                {unit.label}
              </Select.Item>
            ))}
          </Select.Content>
        </Select>
        <Modal>
          <Modal.Trigger render={<Button type="button" />}>Reset station</Modal.Trigger>
          <Modal.Content container={panel}>
            <Modal.Header>Reset station</Modal.Header>
            <Modal.Body>Readings stay; only the display settings reset.</Modal.Body>
          </Modal.Content>
        </Modal>
      </Stack>
    </Box>
  )
}
