'use client'

import { Body, Stack, Switch } from '@blocks/design-system'
import { useState } from 'react'

export default function Digest() {
  const [enabled, setEnabled] = useState(false)
  return (
    <Stack gap="xs">
      <Switch checked={enabled} onCheckedChange={setEnabled}>
        Weekly snow digest
      </Switch>
      <Body margin="none" role="status">
        Digest emails are {enabled ? 'on' : 'off'}.
      </Body>
    </Stack>
  )
}
