'use client'

import { Box, Button, Modal } from '@blocks/design-system'
import { useState } from 'react'

// The panel forces a dark theme; the modal mounts inside it to inherit that.
export default function ThemedContainer() {
  const [panel, setPanel] = useState<HTMLElement | null>(null)
  return (
    <Box as="section" ref={setPanel} data-ds-theme="dark" aria-label="Dark editor" padding="lg" backgroundColor="bg" color="text">
      <Modal>
        <Modal.Trigger render={<Button type="button" />}>Open editor settings</Modal.Trigger>
        <Modal.Content container={panel}>
          <Modal.Header>Editor settings</Modal.Header>
          <Modal.Body>These settings use the editor’s dark theme.</Modal.Body>
        </Modal.Content>
      </Modal>
    </Box>
  )
}
