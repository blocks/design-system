'use client'

import { Box, Button, Stack } from '@blocks/design-system'
import { type FormEvent, useState } from 'react'

export default function EditWithCancel() {
  const [saved, setSaved] = useState({ name: 'Launch checklist', count: 0 })
  const [draft, setDraft] = useState(saved.name)

  function save(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setSaved((previous) => ({ name: draft, count: previous.count + 1 }))
  }

  return (
    <Stack as="form" gap="sm" onSubmit={save} aria-label="Rename item">
      <Box as="label" htmlFor="item-name">
        Item name
      </Box>
      <Box as="input" id="item-name" value={draft} onChange={(event) => setDraft(event.target.value)} padding="xs" border="default" />
      <Stack direction="row" gap="sm">
        <Button type="submit" variant="primary">
          Save
        </Button>
        {/* An explicit type: a button in a form submits unless told otherwise. */}
        <Button type="button" onClick={() => setDraft(saved.name)}>
          Cancel
        </Button>
      </Stack>
      <p role="status">
        Saved “{saved.name}” {saved.count} {saved.count === 1 ? 'time' : 'times'}
      </p>
    </Stack>
  )
}
