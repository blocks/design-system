'use client'

import {
  BodySmall,
  Button,
  Card,
  Checkbox,
  Heading,
  Stack,
  Switch,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableHeader,
  TableRow,
  Text,
  toastSuccess,
} from '@blocks/design-system'
import { Lock } from 'lucide-react'
import { useId, useState } from 'react'
import styles from './notification-preferences.module.css'

const channels = [
  { id: 'email', label: 'Email' },
  { id: 'push', label: 'Push' },
  { id: 'sms', label: 'SMS' },
] as const

type Channel = (typeof channels)[number]['id']

const events = [
  { id: 'mentions', label: 'Mentions', description: 'Someone @mentions you or your team.' },
  { id: 'comments', label: 'Comments', description: 'Replies on items you created or follow.' },
  { id: 'assignments', label: 'Assignments', description: 'An item is assigned to you.' },
  { id: 'digest', label: 'Weekly digest', description: 'A Monday summary of your workspace.' },
  { id: 'security', label: 'Security alerts', description: 'New sign-ins and password changes.' },
] as const

type EventId = (typeof events)[number]['id']
type Matrix = Record<EventId, Record<Channel, boolean>>

// Security alerts always go to email; that cell can't be turned off.
const isLocked = (event: EventId, channel: Channel) => event === 'security' && channel === 'email'

const initialMatrix: Matrix = {
  mentions: { email: true, push: true, sms: false },
  comments: { email: true, push: false, sms: false },
  assignments: { email: true, push: true, sms: false },
  digest: { email: true, push: false, sms: false },
  security: { email: true, push: true, sms: true },
}

type Cell = [EventId, Channel]
const allCells: Cell[] = events.flatMap((event) => channels.map((channel): Cell => [event.id, channel.id]))
const columnCells = (channel: Channel) => allCells.filter(([, cellChannel]) => cellChannel === channel)

// A notification matrix: one checkbox per event and channel, plus a checkbox
// in each column header that sets the whole channel (mixed when only some are on).
export default function NotificationPreferences() {
  const titleId = useId()
  const pauseNoteId = useId()
  const lockedNoteId = useId()
  const [matrix, setMatrix] = useState(initialMatrix)
  const [pausedUntil, setPausedUntil] = useState<string | null>(null)
  const paused = pausedUntil !== null

  // The combined state of a set of cells, ignoring the locked one.
  function summarize(cells: Cell[]) {
    const editable = cells.filter(([event, channel]) => !isLocked(event, channel))
    const on = editable.filter(([event, channel]) => matrix[event][channel]).length
    return { checked: on === editable.length, indeterminate: on > 0 && on < editable.length }
  }

  function setCells(cells: Cell[], checked: boolean) {
    setMatrix((current) => {
      const next = structuredClone(current)
      for (const [event, channel] of cells) {
        if (!isLocked(event, channel)) next[event][channel] = checked
      }
      return next
    })
  }

  function pause(checked: boolean) {
    // Computed in the handler, never during render, so server and client agree.
    const until = new Date(Date.now() + 8 * 60 * 60 * 1000)
    setPausedUntil(checked ? until.toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' }) : null)
  }

  return (
    <Card
      as="section"
      aria-labelledby={titleId}
      padding={{ base: 'md', sm: 'lg' }}
      borderRadius="xl"
      dangerouslySetClassName={styles.preferences}
    >
      <Stack gap="lg">
        <Stack gap="xs">
          <Heading as="h3" id={titleId} fontSize="lg" margin="none">
            Notifications
          </Heading>
          <BodySmall color="text-muted" margin="none">
            Choose where Ledger reaches you for each kind of update.
          </BodySmall>
        </Stack>

        <div className={styles.pause} data-paused={paused || undefined}>
          <Switch checked={paused} onCheckedChange={pause} aria-describedby={pauseNoteId}>
            <Text fontWeight="semibold" fontSize="sm">
              Pause all for 8 hours
            </Text>
          </Switch>
          <BodySmall id={pauseNoteId} color="text-muted" margin="none" role="status">
            {paused
              ? `Paused until ${pausedUntil}. Security alerts still arrive.`
              : 'Security alerts arrive even while paused.'}
          </BodySmall>
        </div>

        <TableContainer tabIndex={0} role="region" aria-labelledby={titleId}>
          <Table dangerouslySetClassName={styles.matrix}>
            <TableHeader>
              <TableRow>
                <TableHead scope="col">Event</TableHead>
                {channels.map((channel) => {
                  const column = summarize(columnCells(channel.id))
                  return (
                    <TableHead key={channel.id} scope="col" dangerouslySetClassName={styles.choice}>
                      <Checkbox
                        checked={column.checked}
                        indeterminate={column.indeterminate}
                        disabled={paused}
                        onCheckedChange={(checked) => setCells(columnCells(channel.id), checked)}
                      >
                        <span className={styles.channel}>{channel.label}</span>
                      </Checkbox>
                    </TableHead>
                  )
                })}
              </TableRow>
            </TableHeader>
            <TableBody>
              {events.map((event) => (
                <TableRow key={event.id}>
                  <TableHead scope="row">
                    <span className={styles.event}>{event.label}</span>
                    <span className={styles.description}>{event.description}</span>
                  </TableHead>
                  {channels.map((channel) => {
                    const locked = isLocked(event.id, channel.id)
                    return (
                      <TableCell key={channel.id} dangerouslySetClassName={styles.choice}>
                        {locked ? (
                          // Read-only rather than disabled: it stays on, at full strength, even while paused.
                          <span className={styles.cell}>
                            <Checkbox
                              aria-label={`${event.label} by ${channel.label}, always on`}
                              aria-describedby={lockedNoteId}
                              checked
                              readOnly
                            />
                            <Lock aria-hidden size={12} className={styles.lock} />
                          </span>
                        ) : (
                          <Checkbox
                            aria-label={`${event.label} by ${channel.label}`}
                            checked={matrix[event.id][channel.id]}
                            disabled={paused}
                            onCheckedChange={(checked) => setCells([[event.id, channel.id]], checked)}
                          />
                        )}
                      </TableCell>
                    )
                  })}
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>

        <p id={lockedNoteId} className={styles.footnote}>
          <Lock aria-hidden size={12} />
          Security alerts always go to your email, so you can act quickly if someone else signs in.
        </p>

        <Stack direction="row" justify="end">
          <Button type="button" variant="primary" onClick={() => toastSuccess('Notification preferences saved')}>
            Save preferences
          </Button>
        </Stack>
      </Stack>
    </Card>
  )
}
