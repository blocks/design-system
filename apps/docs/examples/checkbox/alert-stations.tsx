'use client'

import { Button, Checkbox, Stack } from '@blocks/design-system'
import { useState } from 'react'

const stations = [
  { id: 'mount-hood', name: 'Mount Hood' },
  { id: 'alta', name: 'Alta' },
  { id: 'stevens-pass', name: 'Stevens Pass' },
]

export default function AlertStations() {
  const [selected, setSelected] = useState<string[]>([])
  const all = selected.length === stations.length
  const some = selected.length > 0 && !all

  return (
    <Stack as="form" action="/components/checkbox" method="get" gap="sm" aria-label="Storm alerts">
      <Checkbox
        checked={all}
        indeterminate={some}
        onCheckedChange={(checked) => setSelected(checked ? stations.map((station) => station.id) : [])}
      >
        All stations
      </Checkbox>
      <Stack as="fieldset" gap="xs" paddingLeft="lg" margin="none" dangerouslySetStyle={{ border: 'none' }}>
        <legend className="visually-hidden">Stations</legend>
        {stations.map((station) => (
          <Checkbox
            key={station.id}
            name="station"
            value={station.id}
            checked={selected.includes(station.id)}
            onCheckedChange={(checked) =>
              setSelected((current) => (checked ? [...current, station.id] : current.filter((id) => id !== station.id)))
            }
          >
            {station.name}
          </Checkbox>
        ))}
        <Checkbox name="station" value="taos" disabled>
          Taos (offline)
        </Checkbox>
      </Stack>
      <div>
        <Button type="submit" variant="primary">
          Save alerts
        </Button>
      </div>
    </Stack>
  )
}
