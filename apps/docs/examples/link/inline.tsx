import { Body, Link } from '@blocks/design-system'

export default function Inline() {
  return (
    <Body>
      Readings come from the{' '}
      <Link href="https://www.nrcs.usda.gov/resources/data-and-reports/snow-and-climate-monitoring-predictive-maps" rel="noreferrer">
        SNOTEL network
      </Link>
      . Muted links work for secondary details: <Link href="#methodology" color="text-muted">methodology</Link>.
    </Body>
  )
}
