import { Body, Box, Container, Heading, Measure, Stack, Text } from '@blocks/design-system'

// Full-width bands with their content in a Container, so every band's text
// starts at the same edge. The article inside is a Measure: Container sets
// the page's width, Measure the reading width within it.
export default function PageSections() {
  return (
    <Stack gap="none">
      <Box as="header" backgroundColor="bg-subtle" borderBottom="default">
        <Container paddingY="lg">
          <Text fontWeight="semibold">Field station</Text>
        </Container>
      </Box>
      <Container as="main" paddingY="xl">
        <Measure as="article" marginX="none" aria-labelledby="season-report">
          <Heading as="h3" id="season-report" marginTop="none">
            Season report
          </Heading>
          <Body>
            The snowpack crossed its median depth in the second week of January and stayed above it until the thaw. The
            readings below come from the upper course.
          </Body>
        </Measure>
      </Container>
      <Box as="footer" backgroundColor="bg-subtle" borderTop="default">
        <Container paddingY="lg">
          <Text fontSize="sm" color="text-muted">
            Updated hourly
          </Text>
        </Container>
      </Box>
    </Stack>
  )
}
