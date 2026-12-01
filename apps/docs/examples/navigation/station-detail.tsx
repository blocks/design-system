import { Box, Breadcrumb, Grid, Heading, Sidebar } from '@blocks/design-system'

const regions = [
  { id: 'oregon', name: 'Oregon' },
  { id: 'washington', name: 'Washington' },
  { id: 'utah', name: 'Utah' },
]

export default function StationDetail() {
  return (
    <Grid columns="10rem minmax(0, 1fr)" gap="lg">
      <Box as="nav" aria-label="Regions" border="default">
        <Sidebar.Root>
          <Sidebar.Section>
            {regions.map((region) => (
              <Sidebar.Item
                key={region.id}
                as="a"
                href={`#region-${region.id}`}
                active={region.id === 'oregon'}
                aria-current={region.id === 'oregon' ? 'true' : undefined}
              >
                {region.name}
              </Sidebar.Item>
            ))}
          </Sidebar.Section>
          <Sidebar.Divider />
          <Sidebar.Section>
            <Sidebar.Item as="a" href="#saved-stations">
              Saved stations
            </Sidebar.Item>
          </Sidebar.Section>
        </Sidebar.Root>
      </Box>
      <Box>
        <Breadcrumb.Root>
          <Breadcrumb.Item href="#stations">Stations</Breadcrumb.Item>
          <Breadcrumb.Item href="#region-oregon">Oregon</Breadcrumb.Item>
          <Breadcrumb.Item isCurrentPage>Mount Hood</Breadcrumb.Item>
        </Breadcrumb.Root>
        <Heading as="h3" marginTop="md">
          Mount Hood
        </Heading>
      </Box>
    </Grid>
  )
}
