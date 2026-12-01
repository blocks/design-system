import { Heading, Stack } from '@blocks/design-system'

export default function HeadingLevels() {
  return (
    <Stack gap="sm">
      <Heading as="h2" fontSize="lg">
        A second-level heading at the lg size
      </Heading>
      <Heading as="h3" fontSize="xxl">
        A third-level heading at the xxl size
      </Heading>
      <Heading as="span" fontSize="md" color="text-muted">
        A heading style on a span, outside the outline
      </Heading>
    </Stack>
  )
}
