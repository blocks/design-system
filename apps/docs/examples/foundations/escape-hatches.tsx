import { Card, Heading } from '@blocks/design-system'

// No className or style props: escape hatches say so out loud.
export default function EscapeHatches() {
  return (
    <Card dangerouslySetClassName="station-card-print" dangerouslySetStyle={{ breakInside: 'avoid' }}>
      <Heading as="h3" fontSize="md">
        Mount Hood
      </Heading>
    </Card>
  )
}
