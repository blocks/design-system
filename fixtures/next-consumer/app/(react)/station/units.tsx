'use client'

// A client-authored instance using the dot API, independent of the server tabs.
import { Tabs } from '@blocks/design-system'
import { useState } from 'react'

export function StationUnits() {
  const [units, setUnits] = useState('imperial')
  return (
    <section aria-label="Units">
      <Tabs value={units} onValueChange={(value) => setUnits(String(value))}>
        <Tabs.List aria-label="Units">
          <Tabs.Tab value="imperial">Imperial</Tabs.Tab>
          <Tabs.Tab value="metric">Metric</Tabs.Tab>
        </Tabs.List>
        <Tabs.Panel value="imperial">Snow depth 84 in</Tabs.Panel>
        <Tabs.Panel value="metric">Snow depth 213 cm</Tabs.Panel>
      </Tabs>
      <p>Showing {units} units</p>
    </section>
  )
}
