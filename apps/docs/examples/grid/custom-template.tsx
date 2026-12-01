import { Box, Grid } from '@blocks/design-system'

export default function CustomTemplate() {
  return (
    <Grid columns="12rem minmax(0, 1fr)" gap="lg">
      <Box as="aside" aria-label="Filters" padding="md" border="default">
        Filters
      </Box>
      <Box padding="md" border="default">
        Results
      </Box>
    </Grid>
  )
}
