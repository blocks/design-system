import { Body, BodySmall, Heading, Measure, Text } from '@blocks/design-system'

export default function StationGuide() {
  return (
    <Measure as="article" aria-labelledby="guide-title" marginX="none">
      <Heading as="h2" id="guide-title" fontSize="xl">
        Station guide
      </Heading>
      <Body>
        Each station reports snow depth, water content and temperature. Readings arrive hourly and are checked against
        nearby stations before they appear here.
      </Body>
      <Heading as="h3" fontSize="lg">
        Snow depth
      </Heading>
      <Body>
        Depth is measured by an ultrasonic sensor above a level board. <Text fontWeight="semibold">Sudden drops</Text>{' '}
        usually mean wind, not melt.
      </Body>
      <BodySmall color="text-muted">Sensor accuracy is about half an inch.</BodySmall>
      <Heading as="h3" fontSize="lg">
        Water content
      </Heading>
      <Body>Snow water equivalent is the depth of water the snowpack would make if it all melted at once.</Body>
    </Measure>
  )
}
