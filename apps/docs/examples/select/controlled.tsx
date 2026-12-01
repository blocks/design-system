'use client'

import { Body, Select, Stack } from '@blocks/design-system'
import { useState } from 'react'

const items = [
  { value: 'depth', label: 'Snow depth' },
  { value: 'swe', label: 'Water equivalent' },
  { value: 'temp', label: 'Temperature' },
]

export default function Controlled() {
  const [metric, setMetric] = useState<string | null>(null)
  return (
    <Stack gap="xs">
      <Select items={items} value={metric} onValueChange={(value) => setMetric(value)}>
        <Select.Label>Chart</Select.Label>
        <Select.Trigger placeholder="Choose a reading" />
        <Select.Content>
          {items.map((item) => (
            <Select.Item key={item.value} value={item.value}>
              {item.label}
            </Select.Item>
          ))}
        </Select.Content>
      </Select>
      <Body margin="none">Charting: {metric ? items.find((item) => item.value === metric)?.label : 'nothing yet'}</Body>
    </Stack>
  )
}
