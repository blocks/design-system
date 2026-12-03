'use client'

import {
  BodySmall,
  Button,
  Heading,
  Input,
  Label,
  Radio,
  RadioGroup,
  Separator,
  Stack,
  Text,
  toastSuccess,
} from '@blocks/design-system'
import { Minus, MountainSnow, Plus, Star } from 'lucide-react'
import { useId, useState } from 'react'
import styles from './hotel-booking.module.css'

interface Room {
  id: string
  name: string
  details: string
  sleeps: number
  rate: number
}

// A non-empty tuple, so rooms[0] is always a Room.
const rooms: [Room, ...Room[]] = [
  { id: 'forest-queen', name: 'Forest Queen', details: 'Queen bed, forest view', sleeps: 2, rate: 189 },
  { id: 'ridge-king', name: 'Ridge King Suite', details: 'King bed, fireplace, balcony', sleeps: 3, rate: 264 },
  { id: 'family-loft', name: 'Family Loft', details: 'King and two twins, kitchenette', sleeps: 5, rate: 329 },
]

const cleaningFee = 45
const taxRate = 0.115
const dayMs = 24 * 60 * 60 * 1000

const usd = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 })
const usdCents = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' })
const shortDate = new Intl.DateTimeFormat('en-US', { month: 'short', day: 'numeric', timeZone: 'UTC' })

// Date inputs give "YYYY-MM-DD". Reading them as UTC keeps the night count
// free of time zones and daylight saving.
function toUtc(value: string) {
  const [year, month, day] = value.split('-').map(Number)
  return year && month && day ? Date.UTC(year, month - 1, day) : Number.NaN
}

function plusOneDay(value: string) {
  const time = toUtc(value)
  return Number.isNaN(time) ? undefined : new Date(time + dayMs).toISOString().slice(0, 10)
}

// An app-owned counter: a labelled group with − and + buttons. At a limit the
// buttons are aria-disabled rather than disabled, so focus stays on them.
function Stepper(props: {
  label: string
  hint: string
  value: number
  min: number
  max: number
  onChange: (value: number) => void
}) {
  const { label, hint, value, min, max, onChange } = props
  const labelId = useId()
  const noun = label.toLowerCase()
  return (
    <fieldset className={styles.stepper} aria-labelledby={labelId}>
      <Stack gap="none">
        <Text id={labelId} fontSize="sm" fontWeight="semibold">
          {label}
        </Text>
        <Text fontSize="xs" color="text-muted">
          {hint}
        </Text>
      </Stack>
      <div className={styles.stepperControls}>
        <Button
          type="button"
          size="sm"
          borderRadius="circle"
          aria-label={`Fewer ${noun}`}
          aria-disabled={value <= min}
          onClick={() => value > min && onChange(value - 1)}
        >
          <Minus aria-hidden size={14} />
        </Button>
        <output className={styles.count}>
          {value}
          <span className={styles.visuallyHidden}> {noun}</span>
        </output>
        <Button
          type="button"
          size="sm"
          borderRadius="circle"
          aria-label={`More ${noun}`}
          aria-disabled={value >= max}
          onClick={() => value < max && onChange(value + 1)}
        >
          <Plus aria-hidden size={14} />
        </Button>
      </div>
    </fieldset>
  )
}

// A booking widget for a fictional lodge: dates, guests and a room, with a
// price breakdown that updates as each one changes.
export default function HotelBooking() {
  const titleId = useId()
  const checkInId = useId()
  const checkOutId = useId()
  const dateErrorId = useId()
  const roomLabelId = useId()
  const summaryId = useId()
  const [checkIn, setCheckIn] = useState('2027-01-15')
  const [checkOut, setCheckOut] = useState('2027-01-18')
  const [adults, setAdults] = useState(2)
  const [children, setChildren] = useState(0)
  const [roomId, setRoomId] = useState('ridge-king')

  const guests = adults + children
  const largestRoom = Math.max(...rooms.map((room) => room.sleeps))
  const room = rooms.find((option) => option.id === roomId) ?? rooms[0]
  const nights = Math.round((toUtc(checkOut) - toUtc(checkIn)) / dayMs)
  const datesValid = Number.isFinite(nights) && nights > 0
  const lodging = datesValid ? room.rate * nights : 0
  const taxes = (lodging + cleaningFee) * taxRate
  const total = lodging + cleaningFee + taxes
  const stay = `${shortDate.format(toUtc(checkIn))} to ${shortDate.format(toUtc(checkOut))}`
  const freeCancellationUntil = shortDate.format(toUtc(checkIn) - 7 * dayMs)

  // Changing the party moves the booking to a room that still fits.
  function setParty(nextAdults: number, nextChildren: number) {
    setAdults(nextAdults)
    setChildren(nextChildren)
    if (room.sleeps < nextAdults + nextChildren) {
      const fits = rooms.find((option) => option.sleeps >= nextAdults + nextChildren)
      if (fits) setRoomId(fits.id)
    }
  }

  function reserve() {
    if (!datesValid) {
      document.getElementById(checkOutId)?.focus()
      return
    }
    const party = `${guests} ${guests === 1 ? 'guest' : 'guests'}`
    toastSuccess(`${room.name} reserved`, { description: `${stay} · ${party} · ${usdCents.format(total)}` })
  }

  return (
    <section className={styles.booking} aria-labelledby={titleId}>
      <div className={styles.layout}>
        <Stack gap="lg">
          <Stack direction="row" gap="md" align="center">
            <span className={styles.logo}>
              <MountainSnow aria-hidden size={22} />
            </span>
            <Stack gap="none">
              <Heading as="h3" id={titleId} fontSize="lg" margin="none">
                Alder Ridge Lodge
              </Heading>
              <Text fontSize="sm" color="text-muted">
                <Star aria-hidden size={12} className={styles.star} /> 4.8 · 212 stays · Silverpine, Colorado
              </Text>
            </Stack>
          </Stack>

          <div className={styles.dates}>
            <div>
              <Label htmlFor={checkInId}>Check-in</Label>
              <Input
                id={checkInId}
                type="date"
                value={checkIn}
                min="2027-01-01"
                onChange={(event) => setCheckIn(event.currentTarget.value)}
              />
            </div>
            <div>
              <Label htmlFor={checkOutId}>Check-out</Label>
              <Input
                id={checkOutId}
                type="date"
                value={checkOut}
                min={plusOneDay(checkIn)}
                variant={datesValid ? 'default' : 'error'}
                aria-describedby={datesValid ? undefined : dateErrorId}
                onChange={(event) => setCheckOut(event.currentTarget.value)}
              />
            </div>
            {!datesValid && (
              <BodySmall id={dateErrorId} color="danger-text" margin="none" dangerouslySetClassName={styles.dateError}>
                Check-out must be at least one night after check-in.
              </BodySmall>
            )}
          </div>

          <div className={styles.guests}>
            <Stepper
              label="Adults"
              hint="Ages 13 and up"
              value={adults}
              min={1}
              max={largestRoom - children}
              onChange={(value) => setParty(value, children)}
            />
            <Separator />
            <Stepper
              label="Children"
              hint="Ages 2 to 12"
              value={children}
              min={0}
              max={Math.min(4, largestRoom - adults)}
              onChange={(value) => setParty(adults, value)}
            />
          </div>

          <Stack gap="sm">
            <Text id={roomLabelId} fontSize="sm" fontWeight="semibold">
              Room
            </Text>
            <RadioGroup
              aria-labelledby={roomLabelId}
              value={roomId}
              onValueChange={(value) => setRoomId(String(value))}
              dangerouslySetClassName={styles.rooms}
            >
              {rooms.map((option) => {
                const fits = option.sleeps >= guests
                return (
                  <Radio key={option.id} value={option.id} disabled={!fits}>
                    <span className={styles.roomText}>
                      <span className={styles.roomName}>{option.name}</span>
                      <span className={styles.roomMeta}>
                        {option.details} · sleeps {option.sleeps}
                        {!fits && ' · too small for your party'}
                      </span>
                    </span>
                    <span className={styles.roomPrice}>
                      <strong>{usd.format(option.rate)}</strong> per night
                    </span>
                  </Radio>
                )
              })}
            </RadioGroup>
          </Stack>
        </Stack>

        <section className={styles.summary} aria-labelledby={summaryId}>
          <Heading as="h4" id={summaryId} fontSize="md" margin="none">
            Your stay
          </Heading>
          <Text fontSize="sm" color="text-muted">
            {datesValid ? `${stay}, ${room.name}` : 'Choose your dates'}
          </Text>
          <dl className={styles.breakdown}>
            <div>
              <dt>
                {usd.format(room.rate)} × {datesValid ? nights : 0} {nights === 1 ? 'night' : 'nights'}
              </dt>
              <dd>{usdCents.format(lodging)}</dd>
            </div>
            <div>
              <dt>Cleaning fee</dt>
              <dd>{usdCents.format(cleaningFee)}</dd>
            </div>
            <div>
              <dt>Lodging tax (11.5%)</dt>
              <dd>{usdCents.format(taxes)}</dd>
            </div>
            <div className={styles.total} aria-live="polite">
              <dt>Total</dt>
              <dd>{usdCents.format(total)}</dd>
            </div>
          </dl>
          <Button type="button" variant="primary" size="lg" onClick={reserve}>
            Reserve
          </Button>
          <Text fontSize="xs" color="text-muted" dangerouslySetClassName={styles.centered}>
            You won’t be charged until check-in.
            {datesValid && ` Free cancellation until ${freeCancellationUntil}.`}
          </Text>
        </section>
      </div>
    </section>
  )
}
