'use client'

import { BodySmall, Button, Heading, Popover, Stack, Text } from '@blocks/design-system'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { useId, useState } from 'react'
import styles from './month-calendar.module.css'

type Category = 'launch' | 'design' | 'ops' | 'team'

const categories: Record<Category, string> = { launch: 'Launch', design: 'Design', ops: 'Operations', team: 'Team' }

interface CalendarEvent {
  id: string
  date: string
  time: string
  title: string
  category: Category
}

const events: CalendarEvent[] = [
  { id: 'design-crit-feb', date: '2027-02-24', time: '14:00', title: 'Design critique', category: 'design' },
  { id: 'planning-q2', date: '2027-03-01', time: '10:00', title: 'Q2 planning kickoff', category: 'team' },
  { id: 'oncall-handoff-1', date: '2027-03-02', time: '09:30', title: 'On-call handoff', category: 'ops' },
  { id: 'design-crit-1', date: '2027-03-03', time: '14:00', title: 'Design critique', category: 'design' },
  { id: 'beta-invites', date: '2027-03-04', time: '11:00', title: 'Beta invites go out', category: 'launch' },
  { id: 'offsite', date: '2027-03-06', time: 'All day', title: 'Team hike, Larch Ridge', category: 'team' },
  { id: 'oncall-handoff-2', date: '2027-03-09', time: '09:30', title: 'On-call handoff', category: 'ops' },
  { id: 'usability-1', date: '2027-03-09', time: '13:00', title: 'Usability sessions', category: 'design' },
  { id: 'design-crit-2', date: '2027-03-10', time: '14:00', title: 'Design critique', category: 'design' },
  { id: 'freeze', date: '2027-03-12', time: '17:00', title: 'Code freeze for 4.0', category: 'launch' },
  { id: 'oncall-handoff-3', date: '2027-03-16', time: '09:30', title: 'On-call handoff', category: 'ops' },
  { id: 'launch-review', date: '2027-03-16', time: '10:30', title: 'Launch readiness review', category: 'launch' },
  { id: 'press-brief', date: '2027-03-16', time: '12:00', title: 'Press briefing prep', category: 'launch' },
  { id: 'icons', date: '2027-03-16', time: '14:00', title: 'Icon set handoff', category: 'design' },
  { id: 'failover-drill', date: '2027-03-16', time: '16:00', title: 'Database failover drill', category: 'ops' },
  { id: 'launch', date: '2027-03-18', time: '09:00', title: 'Fernhill 4.0 launch', category: 'launch' },
  { id: 'launch-party', date: '2027-03-19', time: '17:30', title: 'Launch party', category: 'team' },
  { id: 'retro', date: '2027-03-23', time: '15:00', title: 'Launch retrospective', category: 'team' },
  { id: 'design-crit-3', date: '2027-03-24', time: '14:00', title: 'Design critique', category: 'design' },
  { id: 'cert-renewal', date: '2027-03-29', time: '12:00', title: 'TLS certificate renewal', category: 'ops' },
  { id: 'all-hands', date: '2027-03-31', time: '16:00', title: 'All-hands', category: 'team' },
  { id: 'design-crit-apr', date: '2027-04-07', time: '14:00', title: 'Design critique', category: 'design' },
]

const weekdays = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday']
const months = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December']
const today = '2027-03-09'
const maxChips = 2

const isoDate = (date: Date) => date.toISOString().slice(0, 10)

// Six-or-fewer Monday-first weeks covering the month, in UTC so every
// runtime computes the same days.
function monthGrid(year: number, month: number) {
  const first = new Date(Date.UTC(year, month, 1))
  const leading = (first.getUTCDay() + 6) % 7
  const daysInMonth = new Date(Date.UTC(year, month + 1, 0)).getUTCDate()
  const cells = Math.ceil((leading + daysInMonth) / 7) * 7
  return Array.from({ length: cells }, (_, index) => {
    const date = new Date(Date.UTC(year, month, index - leading + 1))
    return {
      iso: isoDate(date),
      day: date.getUTCDate(),
      weekday: index % 7,
      inMonth: date.getUTCMonth() === month,
      label: `${weekdays[index % 7]}, ${months[date.getUTCMonth()]} ${date.getUTCDate()}`,
    }
  })
}

export default function MonthCalendar() {
  // Months after March 2027, the team's current month.
  const [offset, setOffset] = useState(0)
  const id = useId()
  const year = 2027 + Math.floor((2 + offset) / 12)
  const month = (((2 + offset) % 12) + 12) % 12
  const days = monthGrid(year, month)
  const eventsOn = (iso: string) => events.filter((event) => event.date === iso)
  const agenda = days.filter((day) => day.inMonth && eventsOn(day.iso).length > 0)

  return (
    <Stack as="section" gap="md" aria-labelledby={`${id}-month`} dangerouslySetClassName={styles.calendar}>
      <Stack direction="row" justify="space-between" align="center" gap="md" wrap="wrap">
        <Stack gap="none">
          <Heading as="h2" id={`${id}-month`} fontSize="xl" aria-live="polite">
            {months[month]} {year}
          </Heading>
          <BodySmall color="text-muted" margin="none">
            Fernhill product team
          </BodySmall>
        </Stack>
        <Stack direction="row" gap="sm">
          <Button type="button" size="sm" onClick={() => setOffset(0)} disabled={offset === 0}>
            Today
          </Button>
          <Button type="button" size="sm" variant="ghost" aria-label="Previous month" onClick={() => setOffset(offset - 1)}>
            <ChevronLeft aria-hidden size={16} />
          </Button>
          <Button type="button" size="sm" variant="ghost" aria-label="Next month" onClick={() => setOffset(offset + 1)}>
            <ChevronRight aria-hidden size={16} />
          </Button>
        </Stack>
      </Stack>

      <div className={styles.month}>
        <div className={styles.weekdays} aria-hidden>
          {weekdays.map((weekday) => (
            <span key={weekday}>{weekday.slice(0, 3)}</span>
          ))}
        </div>
        <ol className={styles.grid}>
          {days.map((day) => {
            const dayEvents = day.inMonth ? eventsOn(day.iso) : []
            // A lone third event shows in full rather than as “+1 more”.
            const hidden = dayEvents.length - maxChips
            return (
              <li
                key={day.iso}
                className={styles.day}
                data-outside={!day.inMonth || undefined}
                data-weekend={day.weekday >= 5 || undefined}
                data-today={day.iso === today || undefined}
              >
                <time dateTime={day.iso} className={styles.date}>
                  <span aria-hidden>{day.day}</span>
                  <span className="visually-hidden">
                    {day.label}
                    {day.iso === today && ', today'}
                  </span>
                </time>
                {dayEvents.length > 0 && (
                  <ul className={styles.chips}>
                    {dayEvents.slice(0, hidden > 1 ? maxChips : maxChips + 1).map((event) => (
                      <li key={event.id}>
                        <EventChip event={event} />
                      </li>
                    ))}
                    {hidden > 1 && (
                      <li>
                        <Popover>
                          <Popover.Trigger render={<button type="button" className={styles.more} aria-label={`${hidden} more events on ${day.label}`} />}>
                            +{hidden} more
                          </Popover.Trigger>
                          <Popover.Content side="bottom" align="start">
                            <Popover.Title>{day.label}</Popover.Title>
                            <ul className={styles.popoverList}>
                              {dayEvents.map((event) => (
                                <li key={event.id}>
                                  <EventChip event={event} showTime />
                                </li>
                              ))}
                            </ul>
                          </Popover.Content>
                        </Popover>
                      </li>
                    )}
                  </ul>
                )}
              </li>
            )
          })}
        </ol>
      </div>

      {/* On a narrow screen the grid gives way to a list of the days that have events. */}
      <ol className={styles.agenda} aria-label={`${months[month]} ${year} agenda`}>
        {agenda.map((day) => (
          <li key={day.iso} className={styles.agendaDay} data-today={day.iso === today || undefined}>
            <Text fontSize="sm" fontWeight="semibold">
              <time dateTime={day.iso}>{day.label}</time>
              {day.iso === today && ' · Today'}
            </Text>
            <ul className={styles.popoverList}>
              {eventsOn(day.iso).map((event) => (
                <li key={event.id}>
                  <EventChip event={event} showTime />
                </li>
              ))}
            </ul>
          </li>
        ))}
        {agenda.length === 0 && (
          <li>
            <BodySmall color="text-muted" margin="none">
              Nothing scheduled this month.
            </BodySmall>
          </li>
        )}
      </ol>

      <ul className={styles.legend} aria-label="Categories">
        {(Object.keys(categories) as Category[]).map((category) => (
          <li key={category}>
            <span className={styles.dot} data-category={category} aria-hidden />
            {categories[category]}
          </li>
        ))}
      </ul>
    </Stack>
  )
}

// The category is in the dot's color and, for screen readers, in words.
function EventChip({ event, showTime = false }: { event: CalendarEvent; showTime?: boolean }) {
  return (
    <a href={`#event-${event.id}`} className={styles.chip} title={`${event.time} · ${event.title}`}>
      <span className={styles.dot} data-category={event.category} aria-hidden />
      {showTime && <span className={styles.time}>{event.time}</span>}
      <span className={styles.title}>{event.title}</span>
      <span className="visually-hidden"> ({categories[event.category]})</span>
    </a>
  )
}
