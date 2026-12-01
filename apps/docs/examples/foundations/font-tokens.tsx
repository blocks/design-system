import { Code, Stack, Text } from '@blocks/design-system'

export default function FontTokens() {
  return (
    <Stack gap="xs">
      <Text fontFamily="body">Body text uses --ds-font-body.</Text>
      <Text fontFamily="heading" fontWeight="heading" fontSize="lg">
        Headings use --ds-font-heading.
      </Text>
      <Text>
        Code uses <Code>--ds-font-monospace</Code>.
      </Text>
    </Stack>
  )
}
