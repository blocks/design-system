import { Body, Card, Stack } from '@blocks/design-system'

export default function BorderOptions() {
  return (
    <Stack direction={{ base: 'column', sm: 'row' }} gap="md">
      <Card>
        <Body margin="none">Default</Body>
      </Card>
      <Card borderColor="accent" borderWidth="md">
        <Body margin="none">Selected</Body>
      </Card>
      <Card borderStyle="dashed" backgroundColor="bg-subtle" padding="lg">
        <Body margin="none">Drop files here</Body>
      </Card>
    </Stack>
  )
}
