import { Body, Link } from '@blocks/design-system'

export default function Inline() {
  return (
    <Body>
      Readings come from the{' '}
      <Link href="#station-network">station network</Link>
      . Muted links work for secondary details: <Link href="#methodology" color="text-muted">methodology</Link>.
    </Body>
  )
}
