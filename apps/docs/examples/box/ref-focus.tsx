'use client'

import { Box } from '@blocks/design-system'
import { useRef } from 'react'

export default function RefFocus() {
  const input = useRef<HTMLInputElement>(null)
  return (
    <Box display="flex" gap="sm" alignItems="center">
      <Box as="label" htmlFor="station-search">
        Station
      </Box>
      <Box as="input" id="station-search" ref={input} padding="xs" border="default" />
      <Box as="button" type="button" padding="xs" border="accent" onClick={() => input.current?.focus()}>
        Focus the search
      </Box>
    </Box>
  )
}
