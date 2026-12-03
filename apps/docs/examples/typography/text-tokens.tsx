import { Stack, Text } from '@blocks/design-system'

export default function TextTokens() {
  return (
    <Stack gap="xs">
      <Text fontSize="xl" fontWeight="bold">
        Storm total 18 in
      </Text>
      <Text color="text-muted">Since Tuesday evening</Text>
      <Text fontFamily="monospace" fontSize="sm">
        STN-651 · 05:00 UTC
      </Text>
      <Text color="danger-text" fontWeight="medium">
        Avalanche warning in effect
      </Text>
    </Stack>
  )
}
