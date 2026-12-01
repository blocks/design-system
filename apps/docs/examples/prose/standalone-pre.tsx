import { Pre } from '@blocks/design-system'

export default function StandalonePre() {
  return (
    <Pre tabIndex={0} aria-label="Station response">
      <code>
        {`{"station":"651:OR:SNTL","name":"Mount Hood Test Site","elevation_ft":5370,"snow_depth_in":84,"swe_in":31.2,"observed_at":"2026-12-01T06:00:00-08:00"}`}
      </code>
    </Pre>
  )
}
