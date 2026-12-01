'use client'

import { Button, Stack, toastDismiss, toastError, toastLoading, toastPromise, toastUpdate } from '@blocks/design-system'

// Stands in for a request; resolves or rejects after a moment.
const request = (ok: boolean) =>
  new Promise<string>((resolve, reject) => setTimeout(() => (ok ? resolve('Mount Hood') : reject(new Error('timeout'))), 1000))

export default function SaveStation() {
  async function save() {
    // One notice that changes, rather than a new one per step.
    const id = toastLoading('Saving Mount Hood…', { id: 'save-station' })
    try {
      const name = await request(true)
      toastUpdate(id, `Saved ${name}`, { type: 'success', timeout: 4000 })
    } catch {
      toastUpdate(id, 'Couldn’t save Mount Hood', { type: 'error', timeout: 0 })
    }
  }

  function sync() {
    toastPromise(request(false), {
      loading: 'Syncing readings…',
      success: 'Readings synced',
      error: 'Sync failed. Try again in a minute.',
    })
  }

  return (
    <Stack direction="row" gap="sm" wrap="wrap">
      <Button type="button" variant="primary" onClick={save}>
        Save station
      </Button>
      <Button type="button" onClick={sync}>
        Sync readings
      </Button>
      <Button type="button" variant="ghost" onClick={() => toastError('Station is offline', { timeout: 0 })}>
        Report a problem
      </Button>
      <Button type="button" variant="link" onClick={() => toastDismiss()}>
        Dismiss all
      </Button>
    </Stack>
  )
}
