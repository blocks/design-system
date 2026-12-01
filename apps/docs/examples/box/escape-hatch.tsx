import { Box } from '@blocks/design-system'

export default function EscapeHatch() {
  return (
    <Box
      padding="md"
      border="default"
      // No token for a dashed outline: say so explicitly.
      dangerouslySetStyle={{ outline: '2px dashed var(--ds-color-warning)', outlineOffset: 4 }}
    >
      A one-off dashed outline
    </Box>
  )
}
