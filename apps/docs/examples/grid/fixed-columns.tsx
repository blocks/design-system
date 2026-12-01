import { Box, Grid } from '@blocks/design-system'

export default function FixedColumns() {
  return (
    <Grid columns={4} gap="sm">
      {['Depth', 'New snow', 'Wind', 'Temp'].map((label) => (
        <Box key={label} padding="sm" border="default" textAlign="center">
          {label}
        </Box>
      ))}
    </Grid>
  )
}
