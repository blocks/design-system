import { Box } from '@blocks/design-system'

export default function Spacing() {
  return (
    <Box backgroundColor="surface" padding={{ base: 'sm', md: 'lg' }}>
      <Box backgroundColor="bg" paddingX="lg" paddingY="sm" marginBottom="md" border="default">
        paddingX="lg" paddingY="sm" marginBottom="md"
      </Box>
      <Box backgroundColor="bg" padding="md" marginX="auto" maxWidth="sm" border="default">
        marginX="auto" maxWidth="sm"
      </Box>
    </Box>
  )
}
