'use client'

import { Button, Tooltip } from '@blocks/design-system'

// Client-authored: the dot API and a placement.
export default function Placement() {
  return (
    <Tooltip>
      <Tooltip.Trigger render={<Button type="button" />}>Resync station</Tooltip.Trigger>
      <Tooltip.Content side="right">Fetches the last 24 hours again</Tooltip.Content>
    </Tooltip>
  )
}
