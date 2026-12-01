// The installation guide's first page: a static heading and an interactive
// compound from the same import, in a Server Component, with a scoped theme.
import { Box, Heading, Tabs, TabsList, TabsPanel, TabsTab } from '@blocks/design-system'

export default function FirstPage() {
  return (
    <Box as="article" aria-labelledby="first-station" data-ds-theme="dark" padding="lg" backgroundColor="bg" color="text">
      <Heading as="h2" id="first-station">
        Station
      </Heading>
      <Tabs defaultValue="summary">
        <TabsList aria-label="Station views">
          <TabsTab value="summary">Summary</TabsTab>
          <TabsTab value="history">History</TabsTab>
        </TabsList>
        <TabsPanel value="summary">Current conditions</TabsPanel>
        <TabsPanel value="history">Past observations</TabsPanel>
      </Tabs>
    </Box>
  )
}
