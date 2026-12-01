'use client'

import { Body, Button, Field, Modal, Stack } from '@blocks/design-system'
import { type FormEvent, useRef, useState } from 'react'

export default function RenameItem() {
  const [open, setOpen] = useState(false)
  const [name, setName] = useState('Launch checklist')
  const [renames, setRenames] = useState(0)
  const nameInput = useRef<HTMLInputElement>(null)

  function confirm(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    // The dialog stays mounted while it animates out; a second click must not rename again.
    if (!open) return
    const next = new FormData(event.currentTarget).get('name')
    setName(String(next))
    setRenames((count) => count + 1)
    setOpen(false)
  }

  return (
    <Stack gap="sm" align="start">
      <Body margin="none" role="status">
        {name} · renamed {renames} {renames === 1 ? 'time' : 'times'}
      </Body>
      <Modal open={open} onOpenChange={setOpen}>
        <Modal.Trigger render={<Button type="button" />}>Rename item</Modal.Trigger>
        <Modal.Content initialFocus={nameInput}>
          <Modal.Header>Rename item</Modal.Header>
          <Stack as="form" gap="md" onSubmit={confirm}>
            <Modal.Body>The new name shows on the board and in notifications.</Modal.Body>
            <Field name="name">
              <Field.Label>Name</Field.Label>
              <Field.Control ref={nameInput} defaultValue={name} required />
            </Field>
            <Modal.Footer>
              <Modal.Close render={<Button type="button" variant="ghost" />}>Cancel</Modal.Close>
              <Button type="submit" variant="primary">
                Rename
              </Button>
            </Modal.Footer>
          </Stack>
        </Modal.Content>
      </Modal>
    </Stack>
  )
}
