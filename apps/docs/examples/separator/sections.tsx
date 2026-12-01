import { Body, Heading, Separator, Stack } from '@blocks/design-system'

export default function Sections() {
  return (
    <Stack as="article" gap="md" aria-label="Station summary">
      <Stack gap="xs">
        <Heading as="h3" fontSize="md">
          Today
        </Heading>
        <Body margin="none">4 in of new snow, light wind.</Body>
      </Stack>
      <Separator />
      <Stack gap="xs">
        <Heading as="h3" fontSize="md">
          This week
        </Heading>
        <Body margin="none">Storm totals near 18 in.</Body>
      </Stack>
      {/* Purely visual: hidden from assistive technology. */}
      <Separator aria-hidden="true" dangerouslySetStyle={{ marginTop: 'var(--ds-space-md)' }} />
    </Stack>
  )
}
