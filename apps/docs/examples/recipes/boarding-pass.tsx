'use client'

import { Badge, Button, Stack, Text, toastSuccess } from '@blocks/design-system'
import { Check, Plane, Wallet } from 'lucide-react'
import { useId, useState } from 'react'
import styles from './boarding-pass.module.css'

const flight = {
  number: 'HS 214',
  date: 'Dec 16',
  passenger: 'Mara Okafor',
  confirmation: 'QX7M2K',
  from: { code: 'PDX', city: 'Portland', time: '19:05' },
  to: { code: 'KEF', city: 'Reykjavík', time: '06:40', nextDay: true },
  gate: 'C7',
  seat: '14A',
  group: '3',
  boards: '18:25',
}

const details = [
  { label: 'Passenger', value: flight.passenger, wide: true },
  { label: 'Date', value: flight.date },
  { label: 'Flight', value: flight.number },
  { label: 'Gate', value: flight.gate },
  { label: 'Seat', value: flight.seat },
  { label: 'Cabin', value: 'Main' },
  { label: 'Group', value: flight.group },
  { label: 'Boards', value: flight.boards },
]

// Bar widths (1–3 units, alternating bar and gap) derived from the booking
// code, so the same pass always draws the same barcode.
function barcode(code: string) {
  const widths: number[] = []
  for (const char of `${code}${flight.number}${flight.seat}`.repeat(2)) {
    const value = char.charCodeAt(0)
    widths.push((value % 3) + 1, ((value >> 2) % 3) + 1, ((value >> 4) % 2) + 1)
  }
  let x = 0
  const bars = widths.map((width, index) => {
    const bar = { x, width, isBar: index % 2 === 0 }
    x += width
    return bar
  })
  return { bars: bars.filter((bar) => bar.isBar), length: x }
}

export default function BoardingPass() {
  const [inWallet, setInWallet] = useState(false)
  const id = useId()
  const { bars, length } = barcode(flight.confirmation)

  function addToWallet() {
    if (inWallet) return
    setInWallet(true)
    toastSuccess('Boarding pass added to Wallet', { description: `${flight.number} · Seat ${flight.seat}` })
  }

  return (
    <article aria-labelledby={`${id}-title`} className={styles.pass}>
      <header className={styles.top}>
        <Stack direction="row" align="center" gap="sm">
          <span className={styles.logo} aria-hidden>
            <Plane size={16} />
          </span>
          <span className={styles.airline}>Halcyon Skyways</span>
        </Stack>
        <Text
          as="h3"
          id={`${id}-title`}
          fontSize="xs"
          fontWeight="semibold"
          color="accent-fg"
          margin="none"
          dangerouslySetClassName={styles.eyebrow}
        >
          Boarding<span className={styles.wideOnly}> pass</span>
        </Text>
      </header>

      <div className={styles.main}>
        <Stack direction="row" align="center" justify="space-between" gap="sm" wrap="wrap">
          <Badge tone="success" variant="solid">
            On time
          </Badge>
          <Text fontSize="sm" color="text-muted">
            Gate closes 18:50
          </Text>
        </Stack>

        <div className={styles.route}>
          <div>
            <span className={styles.code}>{flight.from.code}</span>
            <span className={styles.city}>{flight.from.city}</span>
            <span className={styles.time}>Departs {flight.from.time}</span>
          </div>
          <div className={styles.flightPath} aria-hidden>
            <Plane size={20} />
          </div>
          <span className={styles.visuallyHidden}>to</span>
          <div className={styles.arrival}>
            <span className={styles.code}>{flight.to.code}</span>
            <span className={styles.city}>{flight.to.city}</span>
            <span className={styles.time}>
              Arrives {flight.to.time}
              {flight.to.nextDay && <abbr title="the next day"> +1</abbr>}
            </span>
          </div>
        </div>

        <dl className={styles.details}>
          {details.map((detail) => (
            <div key={detail.label} data-wide={detail.wide || undefined}>
              <dt>{detail.label}</dt>
              <dd>{detail.value}</dd>
            </div>
          ))}
        </dl>
      </div>

      <div className={styles.tear} aria-hidden />

      <div className={styles.stub}>
        <svg
          viewBox={`0 0 ${length} 24`}
          preserveAspectRatio="none"
          role="img"
          aria-label={`Barcode for booking ${flight.confirmation}`}
          data-ds-theme="light"
          className={styles.barcode}
        >
          {bars.map((bar) => (
            <rect key={bar.x} x={bar.x} width={bar.width} height="24" />
          ))}
        </svg>
        <Stack direction="row" align="center" justify="space-between" gap="sm" wrap="wrap">
          <Text fontSize="sm" color="text-muted">
            Booking <span className={styles.confirmation}>{flight.confirmation}</span>
          </Text>
          <Button type="button" size="sm" variant={inWallet ? 'ghost' : 'primary'} aria-disabled={inWallet} onClick={addToWallet}>
            {inWallet ? <Check aria-hidden size={14} /> : <Wallet aria-hidden size={14} />}
            {inWallet ? 'In Wallet' : 'Add to wallet'}
          </Button>
        </Stack>
      </div>
    </article>
  )
}
