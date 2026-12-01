'use client'

import { Button, Stack, toast, toastInfo, toastManager, toasts, toastSuccess, toastWarning } from '@blocks/design-system'

export default function Tones() {
  return (
    <Stack direction="row" gap="sm" wrap="wrap">
      <Button type="button" size="sm" onClick={() => toast('Station added to your list')}>
        Default
      </Button>
      <Button type="button" size="sm" onClick={() => toastSuccess('Readings exported')}>
        Success
      </Button>
      <Button type="button" size="sm" onClick={() => toastInfo('New readings every hour')}>
        Info
      </Button>
      <Button type="button" size="sm" onClick={() => toastWarning('Battery low at Alta', { description: 'Readings may pause overnight.' })}>
        Warning
      </Button>
      {/* The same helpers, grouped: toasts.success, toasts.error, toasts.promise… */}
      <Button type="button" size="sm" onClick={() => toasts.info('Grouped helpers work too')}>
        toasts.info
      </Button>
      {/* The underlying Base UI manager, for anything the helpers don't cover. */}
      <Button type="button" size="sm" variant="ghost" onClick={() => toastManager.close()}>
        Close all
      </Button>
    </Stack>
  )
}
