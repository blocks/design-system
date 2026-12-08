import { Button, Stack } from '@blocks/design-system'

export default function Variants() {
  return (
    <Stack direction="row" align="center" gap="md" wrap="wrap">
      <Button type="button" variant="primary">
        Publish
      </Button>
      <Button type="button">Save draft</Button>
      <Button type="button" variant="ghost">
        Discard
      </Button>
      <Button type="button" variant="link">
        View history
      </Button>
      <Button type="button" variant="plain">
        Skip for now
      </Button>
    </Stack>
  )
}
