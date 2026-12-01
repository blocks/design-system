import {
  Badge,
  Body,
  BodySmall,
  Heading,
  Link,
  Measure,
  Stack,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableHeader,
  TableRow,
} from '@blocks/design-system'

const observations = [
  { time: '06:00', depth: '84 in', swe: '31.2 in', temp: '−4 °C' },
  { time: '05:00', depth: '84 in', swe: '31.2 in', temp: '−5 °C' },
  { time: '04:00', depth: '83 in', swe: '31.1 in', temp: '−5 °C' },
]

// A Snotel-style station summary from Server Components only: an article
// with a description list of key readings (app-owned markup, the Datum
// pattern) and a captioned table of observations.
export default function StationSummary() {
  return (
    <Measure as="article" size="lg" marginX="none" aria-labelledby="station-summary-title">
      <Stack gap="md">
        <Stack direction="row" gap="sm" align="center" wrap="wrap">
          <Heading as="h3" id="station-summary-title">
            Mount Hood Test Site
          </Heading>
          <Badge tone="success">Reporting</Badge>
        </Stack>
        <Body margin="none">Elevation 5,370 ft on the south side of Mount Hood, Oregon.</Body>
        <dl className="recipe-datums" aria-label="Current readings">
          <div>
            <dt>Snow depth</dt>
            <dd>84 in</dd>
          </div>
          <div>
            <dt>Water equivalent</dt>
            <dd>31.2 in</dd>
          </div>
          <div>
            <dt>Air temperature</dt>
            <dd>−4 °C</dd>
          </div>
        </dl>
        <TableContainer tabIndex={0} role="region" aria-labelledby="observations-caption">
          <Table>
            <caption id="observations-caption">Hourly observations, December 1</caption>
            <TableHeader>
              <TableRow>
                <TableHead scope="col">Time</TableHead>
                <TableHead scope="col">Depth</TableHead>
                <TableHead scope="col">Water</TableHead>
                <TableHead scope="col">Air</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {observations.map((row) => (
                <TableRow key={row.time}>
                  <TableHead scope="row">{row.time}</TableHead>
                  <TableCell>{row.depth}</TableCell>
                  <TableCell>{row.swe}</TableCell>
                  <TableCell>{row.temp}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
        <BodySmall color="text-muted" margin="none">
          Data: <Link href="#snotel-651">SNOTEL 651:OR:SNTL</Link>
        </BodySmall>
      </Stack>
    </Measure>
  )
}
