import { Box } from '@blocks/design-system'

export default function ResponsiveSummary() {
  return (
    <Box
      as="article"
      aria-labelledby="summary-title"
      display="flex"
      flexDirection={{ base: 'column', md: 'row' }}
      alignItems={{ base: 'stretch', md: 'center' }}
      justifyContent="space-between"
      gap="md"
      padding="lg"
      border="default"
      backgroundColor="bg-subtle"
    >
      <Box>
        <Box as="h3" id="summary-title" margin="none">
          Mount Hood, 5,370 ft
        </Box>
        <Box as="p" margin="none" color="text-muted">
          Snow depth 84 in · updated 6:00 AM
        </Box>
      </Box>
      <Box as="a" href="#station-history" padding="sm" border="accent" textAlign="center">
        View station history
      </Box>
    </Box>
  )
}
