import { Box, Grid, Stack } from '@blocks/design-system'

export default function ResponsiveProps() {
  return (
    <Stack gap={{ base: 'sm', md: 'lg' }}>
      <Box padding={{ base: 'sm', md: 'lg' }} border="default" textAlign={{ base: 'left', md: 'center' }}>
        Padding and alignment change at md (48rem).
      </Box>
      <Grid columns={{ base: 1, sm: 2, lg: 4 }} gap="sm" aria-label="Readings">
        {['Depth', 'New snow', 'Wind', 'Temperature'].map((label) => (
          <Box key={label} padding="sm" backgroundColor="surface">
            {label}
          </Box>
        ))}
      </Grid>
    </Stack>
  )
}
