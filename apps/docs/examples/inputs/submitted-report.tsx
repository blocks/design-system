'use client'

import { Body, Code } from '@blocks/design-system'
import { useEffect, useState } from 'react'

// Reads what the form above submitted, from the URL it navigated to.
export default function SubmittedReport() {
  const [entries, setEntries] = useState<[string, string][]>([])
  useEffect(() => setEntries([...new URLSearchParams(window.location.search)]), [])
  if (entries.length === 0) return <Body color="text-muted">Nothing submitted yet.</Body>
  return (
    <dl aria-label="Submitted report">
      {entries.map(([name, value]) => (
        <div key={name}>
          <dt>
            <Code>{name}</Code>
          </dt>
          <dd style={{ whiteSpace: 'pre-wrap' }}>{value}</dd>
        </div>
      ))}
    </dl>
  )
}
