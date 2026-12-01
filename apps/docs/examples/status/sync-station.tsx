'use client'

import { Badge, Button, Spinner, Stack } from '@blocks/design-system'
import { useState } from 'react'

type State = 'idle' | 'syncing' | 'synced'

export default function SyncStation() {
  const [state, setState] = useState<State>('idle')

  function sync() {
    setState('syncing')
    // Stands in for a request; the docs journey controls the clock.
    setTimeout(() => setState('synced'), 1500)
  }

  return (
    <Stack direction="row" gap="md" align="center" wrap="wrap">
      <Button type="button" onClick={sync} disabled={state === 'syncing'}>
        Sync Mount Hood
      </Button>
      {state === 'syncing' && <Spinner size="sm" label="Syncing Mount Hood" />}
      <span role="status" aria-label="Mount Hood sync">
        {state === 'idle' && <Badge>Not synced</Badge>}
        {state === 'syncing' && <Badge tone="info">Syncing</Badge>}
        {state === 'synced' && <Badge tone="success">Synced just now</Badge>}
      </span>
    </Stack>
  )
}
