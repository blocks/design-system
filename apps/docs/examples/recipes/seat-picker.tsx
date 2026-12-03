'use client'

import { Badge, BodySmall, Button, Card, Heading, InputSelect, Separator, Stack, Text, toastSuccess } from '@blocks/design-system'
import { Accessibility, Check } from 'lucide-react'
import { type ChangeEvent, useEffect, useId, useRef, useState } from 'react'
import styles from './seat-picker.module.css'

const rows = ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'I', 'J']
const seatsPerRow = 12
const seatNumbers = Array.from({ length: seatsPerRow }, (_, index) => index + 1)
const aisleAfter = 6
const maxSeats = 4

const taken = new Set(['A5', 'A6', 'B3', 'B4', 'C9', 'D5', 'D6', 'D7', 'D8', 'E1', 'E2', 'F6', 'F7', 'G10', 'G11', 'G12', 'H4', 'H5', 'I8'])
const wheelchair = new Set(['J1', 'J2', 'J11', 'J12'])

const tickets = {
  adult: { label: 'Adult', price: 14.5 },
  child: { label: 'Child', price: 9.5 },
  senior: { label: 'Senior', price: 11 },
}
type Ticket = keyof typeof tickets
const bookingFee = 1.25

const money = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' })

function seatLabel(seat: string) {
  const status = taken.has(seat) ? 'taken' : wheelchair.has(seat) ? 'wheelchair space' : 'available'
  return `Row ${seat[0]} seat ${seat.slice(1)}, ${status}`
}

// Which edges have seats scrolled past them, so they can fade as a scroll cue.
function scrollEdges(map: HTMLElement) {
  return {
    left: map.scrollLeft > 1,
    right: map.scrollLeft + map.clientWidth < map.scrollWidth - 1,
  }
}

// A cinema seat map from native checkboxes: Tab moves seat to seat, Space
// picks one, and each seat's name says where it is and whether it's free.
export default function SeatPicker() {
  const [selected, setSelected] = useState<{ seat: string; ticket: Ticket }[]>([])
  const [notice, setNotice] = useState('')
  const [overflow, setOverflow] = useState({ left: false, right: false })
  const seatMap = useRef<HTMLDivElement>(null)
  const id = useId()

  // On a phone the rows scroll sideways to keep seats a comfortable size.
  useEffect(() => {
    const map = seatMap.current
    if (!map) return
    const update = () => setOverflow(scrollEdges(map))
    update()
    window.addEventListener('resize', update)
    return () => window.removeEventListener('resize', update)
  }, [])

  function toggle(seat: string, event: ChangeEvent<HTMLInputElement>) {
    if (!event.target.checked) {
      setSelected(selected.filter((choice) => choice.seat !== seat))
      setNotice('')
      return
    }
    if (selected.length >= maxSeats) {
      setNotice(`You can pick up to ${maxSeats} seats. Deselect one to choose ${seat}.`)
      return
    }
    setSelected([...selected, { seat, ticket: 'adult' }])
    setNotice('')
  }

  function setTicket(seat: string, ticket: Ticket) {
    setSelected(selected.map((choice) => (choice.seat === seat ? { ...choice, ticket } : choice)))
  }

  const byType = (Object.keys(tickets) as Ticket[])
    .map((ticket) => ({ ticket, count: selected.filter((choice) => choice.ticket === ticket).length }))
    .filter((group) => group.count > 0)
  const subtotal = selected.reduce((sum, choice) => sum + tickets[choice.ticket].price, 0)
  const total = subtotal + selected.length * bookingFee

  return (
    <section aria-labelledby={`${id}-title`} className={styles.picker}>
      <Stack gap="xs">
        <Stack direction="row" align="center" gap="sm" wrap="wrap">
          <Heading as="h3" id={`${id}-title`} fontSize="lg">
            The Long Thaw
          </Heading>
          <Badge>2h 14m</Badge>
        </Stack>
        <BodySmall margin="none" color="text-muted">
          Lumen Cinema · Hall 3 · Sat, Dec 12 ·&nbsp;7:40&nbsp;PM
        </BodySmall>
      </Stack>

      <fieldset className={styles.map}>
        <legend className={styles.legendText}>Choose up to {maxSeats} seats</legend>
        <div className={styles.screen} aria-hidden>
          <svg viewBox="0 0 400 40" preserveAspectRatio="none" aria-hidden>
            <path d="M8 34 Q200 -2 392 34" className={styles.glow} />
            <path d="M8 34 Q200 -2 392 34" className={styles.curve} />
          </svg>
          <span>Screen</span>
        </div>

        <div
          ref={seatMap}
          className={styles.seats}
          data-fade-left={overflow.left || undefined}
          data-fade-right={overflow.right || undefined}
          onScroll={(event) => setOverflow(scrollEdges(event.currentTarget))}
        >
          <div className={styles.row} aria-hidden>
            <span className={styles.rowLabel} />
            {seatNumbers.map((number) => (
              <SeatNumber key={number} number={number} />
            ))}
            <span className={styles.rowLabel} data-end />
          </div>
          {rows.map((row) => (
            <fieldset key={row} className={styles.row}>
              <legend className={styles.visuallyHidden}>Row {row}</legend>
              <span className={styles.rowLabel} aria-hidden>
                {row}
              </span>
              {seatNumbers.map((number) => {
                const seat = `${row}${number}`
                const isSelected = selected.some((choice) => choice.seat === seat)
                return (
                  <label
                    key={seat}
                    className={styles.seat}
                    data-aisle={number === aisleAfter || undefined}
                    data-wheelchair={wheelchair.has(seat) || undefined}
                  >
                    <input
                      type="checkbox"
                      aria-label={seatLabel(seat)}
                      checked={isSelected}
                      disabled={taken.has(seat)}
                      onChange={(event) => toggle(seat, event)}
                    />
                    {isSelected ? (
                      <Check aria-hidden size={14} />
                    ) : (
                      wheelchair.has(seat) && <Accessibility aria-hidden size={14} />
                    )}
                  </label>
                )
              })}
              <span className={styles.rowLabel} data-end aria-hidden>
                {row}
              </span>
            </fieldset>
          ))}
        </div>

        <ul className={styles.key} aria-label="Seat key">
          <li>
            <span className={styles.swatch} aria-hidden />
            Available
          </li>
          <li>
            <span className={styles.swatch} data-state="selected" aria-hidden>
              <Check size={10} />
            </span>
            Selected
          </li>
          <li>
            <span className={styles.swatch} data-state="taken" aria-hidden />
            Taken
          </li>
          <li>
            <span className={styles.swatch} data-state="wheelchair" aria-hidden>
              <Accessibility size={10} />
            </span>
            Wheelchair space
          </li>
        </ul>
      </fieldset>

      <Card as="section" aria-labelledby={`${id}-summary`} padding="lg" backgroundColor="bg-subtle">
        <Stack gap="md">
          <Stack direction="row" justify="space-between" align="baseline" gap="sm">
            <Heading as="h4" id={`${id}-summary`} fontSize="md">
              Your seats
            </Heading>
            <Text fontSize="sm" color="text-muted">
              {selected.length} of {maxSeats}
            </Text>
          </Stack>

          <p role="status" className={notice ? styles.notice : styles.visuallyHidden}>
            {notice || `${selected.length} ${selected.length === 1 ? 'seat' : 'seats'} selected`}
          </p>

          {selected.length === 0 ? (
            <BodySmall margin="none" color="text-muted">
              Pick seats on the map. The best view is rows E to G, near the middle.
            </BodySmall>
          ) : (
            <ul className={styles.choices}>
              {selected.map((choice) => (
                <li key={choice.seat}>
                  <span className={styles.seatName}>{choice.seat}</span>
                  <InputSelect
                    size="sm"
                    aria-label={`Ticket for seat ${choice.seat}`}
                    value={choice.ticket}
                    onChange={(event) => setTicket(choice.seat, event.target.value as Ticket)}
                  >
                    {(Object.keys(tickets) as Ticket[]).map((ticket) => (
                      <option key={ticket} value={ticket}>
                        {tickets[ticket].label}
                      </option>
                    ))}
                  </InputSelect>
                  <Text fontSize="sm" dangerouslySetClassName={styles.amount}>
                    {money.format(tickets[choice.ticket].price)}
                  </Text>
                </li>
              ))}
            </ul>
          )}

          <Separator />

          <dl className={styles.totals}>
            {byType.map(({ ticket, count }) => (
              <div key={ticket}>
                <dt>
                  {count} × {tickets[ticket].label}
                </dt>
                <dd>{money.format(count * tickets[ticket].price)}</dd>
              </div>
            ))}
            <div>
              <dt>Booking fee</dt>
              <dd>{money.format(selected.length * bookingFee)}</dd>
            </div>
            <div className={styles.total}>
              <dt>Total</dt>
              <dd>{money.format(total)}</dd>
            </div>
          </dl>

          <Button
            type="button"
            variant="primary"
            disabled={selected.length === 0}
            onClick={() =>
              toastSuccess(`Holding ${selected.map((choice) => choice.seat).join(', ')}`, {
                description: 'Your seats are held for 10 minutes while you pay.',
              })
            }
          >
            Continue · {money.format(total)}
          </Button>
        </Stack>
      </Card>
    </section>
  )
}

function SeatNumber({ number }: { number: number }) {
  return (
    <span className={styles.seatNumber} data-aisle={number === aisleAfter || undefined}>
      {number}
    </span>
  )
}
