import { Box, Grid } from '@blocks/design-system'

const stations = [
  { name: 'Mount Hood', state: 'Oregon', depth: '84 in' },
  { name: 'Stevens Pass', state: 'Washington', depth: '61 in' },
  { name: 'Alta', state: 'Utah', depth: '102 in' },
  { name: 'Mammoth', state: 'California', depth: '77 in' },
  { name: 'Big Sky', state: 'Montana', depth: '55 in' },
  { name: 'Taos', state: 'New Mexico', depth: '38 in' },
]

export default function StationCatalog() {
  return (
    <Box as="section" aria-label="Station catalog">
      <Grid as="ul" columns={{ base: 1, md: 3 }} gap="md" margin="none" padding="none">
        {stations.map((station) => (
          <Box as="li" key={station.name} padding="md" border="default" dangerouslySetStyle={{ listStyle: 'none' }}>
            <Box as="a" href={`#${station.name.toLowerCase().replaceAll(' ', '-')}`} display="block">
              {station.name}
            </Box>
            <Box as="span" color="text-muted">
              {station.state} · {station.depth}
            </Box>
          </Box>
        ))}
      </Grid>
      <Box as="a" href="#all-stations" display="inline-block" marginTop="md">
        Browse all stations
      </Box>
    </Box>
  )
}
