import { Button, Stack } from '@blocks/design-system'

export default function Disabled() {
  return (
    <Stack direction="row" gap="md" wrap="wrap">
      <Button type="button" disabled>
        Publish
      </Button>
      <Button as="a" aria-disabled="true" variant="ghost">
        Export (unavailable)
      </Button>
      <Button type="reset" variant="plain" disabled>
        Reset filters
      </Button>
    </Stack>
  )
}
