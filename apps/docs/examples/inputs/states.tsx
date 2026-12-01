import { BodySmall, Input, Label, Stack } from '@blocks/design-system'

export default function States() {
  return (
    <Stack gap="md">
      <Stack gap="xxs">
        <Label htmlFor="state-error">Elevation (ft)</Label>
        <Input id="state-error" variant="error" defaultValue="tall" aria-describedby="state-error-message" />
        <BodySmall id="state-error-message" color="danger-text" margin="none">
          Enter a number, such as 5370.
        </BodySmall>
      </Stack>
      <Stack gap="xxs">
        <Label htmlFor="state-small">Small</Label>
        <Input id="state-small" size="sm" placeholder="sm" />
      </Stack>
      <Stack gap="xxs">
        <Label htmlFor="state-large">Large</Label>
        <Input id="state-large" size="lg" placeholder="lg" />
      </Stack>
    </Stack>
  )
}
