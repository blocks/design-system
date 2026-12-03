'use client'

import { Badge, Button, Select, Stack, Text } from '@blocks/design-system'
import { Info, RefreshCw, TrainFront } from 'lucide-react'
import { useState } from 'react'
import styles from './departures-board.module.css'

type Status = { kind: 'on-time' } | { kind: 'boarding' } | { kind: 'delayed'; expected: string } | { kind: 'cancelled' }

interface Departure {
  id: string
  time: string
  destination: string
  line: 'Coastal' | 'Valley' | 'Airport'
  via: string
  platform: string
  status: Status
}

// The day's departures from a fictional station, in order. The board shows
// the next six; Refresh sends the first one on its way.
const timetable: Departure[] = [
  { id: 'c214', time: '08:41', destination: 'Harbor Point', line: 'Coastal', via: 'Mill Bridge, Saltmarsh', platform: '2', status: { kind: 'boarding' } },
  { id: 'a102', time: '08:44', destination: 'Airport', line: 'Airport', via: 'Exhibition Hall, Terminal 1', platform: '4', status: { kind: 'on-time' } },
  { id: 'v330', time: '08:47', destination: 'Cedar Falls', line: 'Valley', via: 'Orchard Road, Hollins', platform: '1', status: { kind: 'delayed', expected: '08:55' } },
  { id: 'c216', time: '08:52', destination: 'Gull Island', line: 'Coastal', via: 'Saltmarsh, Lighthouse', platform: '3', status: { kind: 'cancelled' } },
  { id: 'a104', time: '08:59', destination: 'Airport', line: 'Airport', via: 'Exhibition Hall, Terminal 1', platform: '4', status: { kind: 'on-time' } },
  { id: 'v332', time: '09:03', destination: 'Pine Summit', line: 'Valley', via: 'Hollins, Upper Ridge', platform: '1', status: { kind: 'on-time' } },
  { id: 'c218', time: '09:10', destination: 'Harbor Point', line: 'Coastal', via: 'Mill Bridge, Saltmarsh', platform: '2', status: { kind: 'on-time' } },
  { id: 'v334', time: '09:14', destination: 'Cedar Falls', line: 'Valley', via: 'Orchard Road, Hollins', platform: '3', status: { kind: 'delayed', expected: '09:18' } },
  { id: 'a106', time: '09:16', destination: 'Airport', line: 'Airport', via: 'Exhibition Hall, Terminal 1', platform: '4', status: { kind: 'on-time' } },
]

const lines = ['All lines', 'Coastal', 'Valley', 'Airport'] as const
type LineFilter = (typeof lines)[number]

const visible = 6

/** One character per tile, like a split-flap display. The row's text is read once, not per letter. */
function Flaps({ text, tone }: { text: string; tone?: 'muted' }) {
  return (
    <span className={tone ? `${styles.flaps} ${styles.muted}` : styles.flaps} aria-hidden>
      {[...text].map((character, i) =>
        // A time's colon sits between the tiles, as on a real board.
        character === ':' ? (
          // biome-ignore lint/suspicious/noArrayIndexKey: characters of a fixed string, in place
          <span key={i} className={styles.colon}>
            :
          </span>
        ) : (
          // biome-ignore lint/suspicious/noArrayIndexKey: characters of a fixed string, in place
          <span key={i} className={styles.flap} style={{ animationDelay: `${i * 35}ms` }}>
            {character}
          </span>
        ),
      )}
    </span>
  )
}

function StatusCell({ status }: { status: Status }) {
  switch (status.kind) {
    case 'boarding':
      return <Badge tone="success" variant="solid">Boarding</Badge>
    case 'on-time':
      return <Badge tone="success">On time</Badge>
    case 'delayed':
      return (
        <Badge tone="warning">
          Exp. <time>{status.expected}</time>
        </Badge>
      )
    case 'cancelled':
      return <Badge tone="danger">Cancelled</Badge>
  }
}

export default function DeparturesBoard() {
  const [departed, setDeparted] = useState(0)
  const [line, setLine] = useState<LineFilter>('All lines')
  // Bumped on every change so the rows remount and flip again.
  const [flip, setFlip] = useState(0)
  // The Select's list mounts inside the board so it keeps the dark theme.
  const [board, setBoard] = useState<HTMLDivElement | null>(null)

  const upcoming = timetable.slice(departed).filter((departure) => line === 'All lines' || departure.line === line)
  const rows = upcoming.slice(0, visible)

  function refresh() {
    setDeparted((count) => (count + 1) % (timetable.length - visible + 1))
    setFlip((count) => count + 1)
  }

  return (
    <div ref={setBoard} className={styles.board} data-ds-theme="dark">
      <Stack direction="row" gap="sm" align="center" justify="space-between" wrap="wrap">
        <Stack direction="row" gap="sm" align="center">
          <TrainFront aria-hidden size={22} className={styles.icon} />
          <Stack gap="none">
            <h3 className={styles.station}>Larch Street</h3>
            <Text fontSize="sm" color="text-muted">
              Departures · updated <time>{timetable[departed]?.time}</time>
            </Text>
          </Stack>
        </Stack>
        <Stack direction="row" gap="xs" align="center">
          <Select
            value={line}
            onValueChange={(value) => {
              setLine(value as LineFilter)
              setFlip((count) => count + 1)
            }}
          >
            <Select.Trigger aria-label="Line" size="sm" />
            <Select.Content container={board}>
              {lines.map((name) => (
                <Select.Item key={name} value={name}>
                  {name}
                </Select.Item>
              ))}
            </Select.Content>
          </Select>
          <Button size="sm" variant="ghost" onClick={refresh} aria-label="Refresh departures">
            <RefreshCw aria-hidden size={16} />
          </Button>
        </Stack>
      </Stack>

      <table className={styles.table} aria-describedby="departures-board-notice">
        <caption className={styles.caption}>Next departures, {line.toLowerCase()}</caption>
        <thead>
          <tr>
            <th scope="col">Time</th>
            <th scope="col">Destination</th>
            <th scope="col" className={styles.platform}>
              <abbr title="Platform">Plat.</abbr>
            </th>
            <th scope="col" className={styles.status}>
              Status
            </th>
          </tr>
        </thead>
        <tbody key={flip}>
          {rows.map((departure) => {
            const cancelled = departure.status.kind === 'cancelled'
            return (
              <tr key={departure.id} className={cancelled ? styles.cancelled : undefined}>
                <th scope="row">
                  <span className={styles.visuallyHidden}>{departure.time}</span>
                  <Flaps text={departure.time} tone={cancelled ? 'muted' : undefined} />
                </th>
                <td>
                  <span className={styles.destination}>{departure.destination}</span>
                  <span className={styles.via}>
                    {/* On a phone the platform moves here from its own column. */}
                    <span className={styles.platformInline}>Plat. {cancelled ? '–' : departure.platform} · </span>
                    {departure.line}
                    <span className={styles.stops}> line via {departure.via}</span>
                  </span>
                </td>
                <td className={styles.platform}>
                  <span className={styles.visuallyHidden}>{cancelled ? 'None' : departure.platform}</span>
                  <Flaps text={cancelled ? '–' : departure.platform} tone={cancelled ? 'muted' : undefined} />
                </td>
                <td className={styles.status}>
                  <StatusCell status={departure.status} />
                </td>
              </tr>
            )
          })}
          {rows.length === 0 && (
            <tr>
              <td colSpan={4} className={styles.empty}>
                No more {line} departures this hour.
              </td>
            </tr>
          )}
        </tbody>
      </table>

      <p id="departures-board-notice" className={styles.notice}>
        <Info aria-hidden size={16} />
        <span>
          Coastal line: buses replace trains between Saltmarsh and Gull Island until 10:00. Allow 20 extra minutes.
        </span>
      </p>
    </div>
  )
}
