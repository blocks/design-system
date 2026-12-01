'use client'

import { Body, Radio, RadioGroup, Stack } from '@blocks/design-system'
import { useState } from 'react'

export default function ControlledUnits() {
  const [units, setUnits] = useState('imperial')
  return (
    <Stack gap="sm">
      <RadioGroup aria-label="Units" value={units} onValueChange={(value) => setUnits(String(value))}>
        <Radio value="imperial">Inches and feet</Radio>
        <Radio value="metric">Centimeters and meters</Radio>
      </RadioGroup>
      <Body margin="none">Snow depth: {units === 'metric' ? '213 cm' : '84 in'}</Body>
    </Stack>
  )
}
