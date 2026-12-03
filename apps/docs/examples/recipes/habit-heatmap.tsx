'use client'

import { BodySmall, Field, Grid, Heading, Select, Stack, Text } from '@blocks/design-system'
import { Flame, Trophy } from 'lucide-react'
import { type KeyboardEvent, useEffect, useId, useMemo, useRef, useState } from 'react'
import styles from './habit-heatmap.module.css'

const DAY = 24 * 60 * 60 * 1000
// A fixed "today" keeps the server and client renders identical.
const today = Date.UTC(2026, 11, 1)
const weeks = 52
// The grid starts on the Sunday 51 weeks before this week's Sunday.
const start = today - new Date(today).getUTCDay() * DAY - (weeks - 1) * 7 * DAY
const dayCount = Math.round((today - start) / DAY) + 1

const weekdays = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday']
const longDate = new Intl.DateTimeFormat('en-US', {
  weekday: 'short',
  month: 'short',
  day: 'numeric',
  year: 'numeric',
  timeZone: 'UTC',
})
const shortMonth = new Intl.DateTimeFormat('en-US', { month: 'short', timeZone: 'UTC' })

interface Habit {
  value: string
  label: string
  unit: string
  seed: number
  /** Chance of doing it on a given day, from day index and whether yesterday counted. */
  chance: (index: number, weekday: number, yesterday: boolean) => number
  amount: [number, number]
  /** Upper bounds of intensity levels 1–3; anything above is level 4. */
  levels: [number, number, number]
}

const habits: [Habit, ...Habit[]] = [
  {
    value: 'run',
    label: 'Morning run',
    unit: 'km',
    seed: 12,
    // Weekends are likelier, and two weeks in July are a holiday.
    chance: (index, weekday, yesterday) =>
      index >= 215 && index < 229 ? 0 : (weekday === 0 || weekday === 6 ? 0.75 : 0.45) + (yesterday ? 0.15 : 0),
    amount: [3, 14],
    levels: [5, 8, 11],
  },
  {
    value: 'read',
    label: 'Read 20 pages',
    unit: 'pages',
    seed: 21,
    chance: (_index, _weekday, yesterday) => (yesterday ? 0.88 : 0.55),
    amount: [20, 80],
    levels: [30, 45, 60],
  },
  {
    value: 'cello',
    label: 'Cello practice',
    unit: 'min',
    seed: 8,
    // A new habit that sticks: rare in winter, nearly daily by autumn.
    chance: (index, _weekday, yesterday) => 0.15 + (index / dayCount) * 0.7 + (yesterday ? 0.1 : 0),
    amount: [10, 75],
    levels: [20, 35, 50],
  },
]

// A small seeded generator (mulberry32): the same habit always draws the same year.
function seeded(seed: number) {
  let state = seed
  return () => {
    state = (state + 0x6d2b79f5) | 0
    let t = Math.imul(state ^ (state >>> 15), 1 | state)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

function buildYear(habit: Habit) {
  const random = seeded(habit.seed)
  const days: { time: number; amount: number; level: number }[] = []
  for (let index = 0; index < dayCount; index++) {
    const time = start + index * DAY
    const yesterday = (days[index - 1]?.amount ?? 0) > 0
    const did = random() < habit.chance(index, new Date(time).getUTCDay(), yesterday)
    const [min, max] = habit.amount
    const amount = did ? Math.round(min + random() * (max - min)) : 0
    const level = amount === 0 ? 0 : 1 + habit.levels.filter((bound) => amount > bound).length
    days.push({ time, amount, level })
  }
  return days
}

function streaks(days: { amount: number }[]) {
  let longest = 0
  let run = 0
  for (const day of days) {
    run = day.amount > 0 ? run + 1 : 0
    longest = Math.max(longest, run)
  }
  return { current: run, longest }
}

// Month labels span the week columns whose Sunday falls in that month.
const months: { key: string; label: string; span: number }[] = []
for (let week = 0; week < weeks; week++) {
  const sunday = new Date(start + week * 7 * DAY)
  const key = `${sunday.getUTCFullYear()}-${sunday.getUTCMonth()}`
  const last = months.at(-1)
  if (last?.key === key) last.span++
  else months.push({ key, label: shortMonth.format(sunday), span: 1 })
}

const levels = [0, 1, 2, 3, 4]
const weekColumns = Array.from({ length: weeks }, (_, week) => week)

export default function HabitHeatmap() {
  const [habitValue, setHabitValue] = useState('run')
  const habit = habits.find((candidate) => candidate.value === habitValue) ?? habits[0]
  const days = useMemo(() => buildYear(habit), [habit])
  const [active, setActive] = useState(dayCount - 1)
  const [hovered, setHovered] = useState<number | null>(null)
  const cells = useRef<(HTMLButtonElement | null)[]>([])
  const scroller = useRef<HTMLDivElement>(null)
  const id = useId()

  // On a phone the grid scrolls; start at the most recent weeks.
  useEffect(() => {
    scroller.current?.scrollTo({ left: scroller.current.scrollWidth })
  }, [])

  const { current, longest } = streaks(days)
  const activeDays = days.filter((day) => day.amount > 0)
  const total = activeDays.reduce((sum, day) => sum + day.amount, 0)
  const dayLabel = (index: number) => {
    const day = days[index]
    if (!day) return ''
    const date = longDate.format(day.time)
    return day.amount ? `${date}: ${day.amount} ${habit.unit}` : `${date}: none`
  }

  // Arrow keys move a day (up and down) or a week (left and right), like a calendar.
  function move(event: KeyboardEvent, index: number) {
    const steps: Record<string, number> = { ArrowUp: -1, ArrowDown: 1, ArrowLeft: -7, ArrowRight: 7 }
    let next = index + (steps[event.key] ?? 0)
    if (event.key === 'Home') next = 0
    if (event.key === 'End') next = dayCount - 1
    if (next === index || next < 0 || next >= dayCount) return
    event.preventDefault()
    setActive(next)
    cells.current[next]?.focus()
  }

  return (
    <section aria-labelledby={`${id}-title`} className={styles.heatmap}>
      <Stack direction="row" justify="space-between" align="end" gap="md" wrap="wrap">
        <Stack gap="xs">
          <Heading as="h3" id={`${id}-title`} fontSize="lg">
            A year of habits
          </Heading>
          <BodySmall margin="none" color="text-muted">
            Dec 2025 – Dec 2026
          </BodySmall>
        </Stack>
        <Field>
          <Select
            items={habits}
            value={habitValue}
            onValueChange={(value) => {
              if (!value) return
              setHabitValue(value)
              setActive(dayCount - 1)
            }}
          >
            <Select.Label>Habit</Select.Label>
            <Select.Trigger size="sm" />
            <Select.Content>
              {habits.map((option) => (
                <Select.Item key={option.value} value={option.value}>
                  {option.label}
                </Select.Item>
              ))}
            </Select.Content>
          </Select>
        </Field>
      </Stack>

      <Grid as="dl" columns={{ base: 2, sm: 4 }} gap="sm" margin="none" dangerouslySetClassName={styles.stats}>
        <div>
          <dt>
            <Flame aria-hidden size={14} /> Current streak
          </dt>
          <dd>{current} days</dd>
        </div>
        <div>
          <dt>
            <Trophy aria-hidden size={14} /> Longest streak
          </dt>
          <dd>{longest} days</dd>
        </div>
        <div>
          <dt>Active days</dt>
          <dd>
            {activeDays.length}
            <Text fontSize="sm" color="text-muted">
              {' '}
              of {dayCount}
            </Text>
          </dd>
        </div>
        <div>
          <dt>Total</dt>
          <dd>
            {total.toLocaleString('en-US')}
            <Text fontSize="sm" color="text-muted">
              {' '}
              {habit.unit}
            </Text>
          </dd>
        </div>
      </Grid>

      <section ref={scroller} aria-labelledby={`${id}-caption`} className={styles.scroller}>
        <table className={styles.grid} onMouseLeave={() => setHovered(null)}>
          <caption id={`${id}-caption`} className={styles.visuallyHidden}>
            {habit.label} by day, past year. Use the arrow keys to move between days.
          </caption>
          <thead>
            <tr>
              <td />
              {months.map((month) => (
                <th key={month.key} scope="colgroup" colSpan={month.span}>
                  <span className={month.span > 2 ? styles.month : styles.visuallyHidden}>{month.label}</span>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {weekdays.map((weekday, row) => (
              <tr key={weekday}>
                <th scope="row">
                  {row % 2 === 1 ? weekday.slice(0, 3) : <span className={styles.visuallyHidden}>{weekday}</span>}
                </th>
                {weekColumns.map((week) => {
                  const index = week * 7 + row
                  const day = days[index]
                  return (
                    <td key={`${weekday}-${week}`}>
                      {day && (
                        <button
                          ref={(node) => {
                            cells.current[index] = node
                          }}
                          type="button"
                          tabIndex={index === active ? 0 : -1}
                          aria-label={dayLabel(index)}
                          data-active={index === active || undefined}
                          data-level={day.level}
                          className={styles.cell}
                          onClick={() => setActive(index)}
                          onFocus={() => setActive(index)}
                          onMouseOver={() => setHovered(index)}
                          onKeyDown={(event) => move(event, index)}
                        />
                      )}
                    </td>
                  )
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </section>

      <Stack direction="row" justify="space-between" align="center" gap="md" wrap="wrap">
        <Text fontSize="sm" aria-hidden dangerouslySetClassName={styles.readout}>
          {dayLabel(hovered ?? active)}
        </Text>
        <div className={styles.legend}>
          <Text fontSize="xs" color="text-muted">
            Less
          </Text>
          {levels.map((level) => (
            <span key={level} data-level={level} className={styles.swatch} />
          ))}
          <Text fontSize="xs" color="text-muted">
            More
          </Text>
          <span className={styles.visuallyHidden}>
            Darker squares mean more: up to {habit.levels[0]}, {habit.levels[1]}, {habit.levels[2]} {habit.unit}, or more.
          </span>
        </div>
      </Stack>
    </section>
  )
}
