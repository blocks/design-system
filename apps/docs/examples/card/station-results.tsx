import { BodySmall, Card, Grid, Heading, Link } from '@blocks/design-system'

const results = [
  { id: 'mount-hood', name: 'Mount Hood', detail: 'Oregon · 84 in of snow' },
  { id: 'alta', name: 'Alta', detail: 'Utah · 102 in of snow' },
]

export default function StationResults() {
  return (
    <Grid as="ul" columns={{ base: 1, sm: 2 }} gap="md" margin="none" padding="none" aria-label="Search results">
      {results.map((result) => (
        <Card as="li" key={result.id} dangerouslySetStyle={{ listStyle: 'none' }}>
          <Heading as="h3" fontSize="md">
            {result.name}
          </Heading>
          <BodySmall color="text-muted">{result.detail}</BodySmall>
          {/* The card is static; its link is the one focus target. */}
          <Link href={`#station-${result.id}`} aria-label={`Open ${result.name}`}>
            Open station
          </Link>
        </Card>
      ))}
    </Grid>
  )
}
