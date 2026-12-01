import { Button, Stack } from '@blocks/design-system'

export default function Sizes() {
  return (
    <Stack direction="row" align="center" gap="md" wrap="wrap">
      <Button type="button" size="sm">
        Retry
      </Button>
      <Button type="button">Retry</Button>
      <Button type="button" size="lg">
        Retry
      </Button>
    </Stack>
  )
}
