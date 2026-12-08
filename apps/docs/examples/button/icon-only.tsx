'use client'

import { Button, Stack } from '@blocks/design-system'
import { Bookmark, Pencil, Trash2 } from 'lucide-react'
import { useState } from 'react'

// Square icon buttons at each size and radius. Each has an aria-label; the
// bookmark toggle reports its state with aria-pressed, which the caller owns.
export default function IconOnly() {
  const [bookmarked, setBookmarked] = useState(false)
  return (
    <Stack direction="row" align="center" gap="md" wrap="wrap">
      <Button type="button" iconOnly size="sm" variant="ghost" aria-label="Edit note">
        <Pencil aria-hidden />
      </Button>
      <Button type="button" iconOnly aria-label="Delete note">
        <Trash2 aria-hidden />
      </Button>
      <Button
        type="button"
        iconOnly
        size="lg"
        borderRadius="circle"
        variant={bookmarked ? 'primary' : 'base'}
        aria-label="Bookmark note"
        aria-pressed={bookmarked}
        onClick={() => setBookmarked(!bookmarked)}
      >
        <Bookmark aria-hidden />
      </Button>
      <Button type="button" iconOnly size="lg" borderRadius="circle" aria-label="Delete archived note" disabled>
        <Trash2 aria-hidden />
      </Button>
    </Stack>
  )
}
