import { Spinner, Stack } from '@blocks/design-system'

export default function SpinnerSizes() {
  return (
    <Stack direction="row" gap="lg" align="center">
      <Spinner size="sm" label="Loading small" />
      <Spinner label="Loading medium" />
      <Spinner size="lg" label="Loading large" />
    </Stack>
  )
}
