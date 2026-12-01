import { Box } from '@blocks/design-system'

export default function Basic() {
  return (
    <Box display="flex" gap="md" padding="lg" backgroundColor="surface">
      <Box padding="md" backgroundColor="bg" border="default">
        Plan
      </Box>
      <Box padding="md" backgroundColor="bg" border="default">
        Review
      </Box>
    </Box>
  )
}
