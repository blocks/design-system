'use client'

import {
  Body,
  BodySmall,
  Button,
  Card,
  Field,
  Heading,
  Separator,
  Stack,
  Text,
  toast,
} from '@blocks/design-system'
import { Backpack, Check, Footprints, type LucideIcon, Minus, Plus, Shirt, ShoppingBag, Trash2 } from 'lucide-react'
import { type FormEvent, useRef, useState } from 'react'
import styles from './shopping-cart.module.css'

interface LineItem {
  id: string
  name: string
  variant: string
  price: number
  quantity: number
  icon: LucideIcon
}

const initialItems: LineItem[] = [
  { id: 'ridgeline', name: 'Ridgeline insulated jacket', variant: 'Spruce · M', price: 248, quantity: 1, icon: Shirt },
  { id: 'socks', name: 'Merino trail socks, 3 pairs', variant: 'Charcoal · L', price: 36, quantity: 2, icon: Footprints },
  { id: 'daypack', name: 'Summit 28 L daypack', variant: 'Basalt', price: 139, quantity: 1, icon: Backpack },
]

const promoCodes: Record<string, number> = { TRAIL10: 0.1 }
const freeShippingFrom = 150
const shippingFee = 8
const taxRate = 0.08
const maxQuantity = 10

const money = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' })

// A cart whose totals are derived from the line items on every render:
// quantities, removals and the promo code all flow into one summary.
export default function ShoppingCart() {
  const [items, setItems] = useState(initialItems)
  const [promo, setPromo] = useState<{ code: string; rate: number } | null>(null)
  const [promoError, setPromoError] = useState<string | null>(null)
  const headingRef = useRef<HTMLHeadingElement>(null)

  const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0)
  const discount = promo ? subtotal * promo.rate : 0
  const shipping = subtotal >= freeShippingFrom ? 0 : shippingFee
  const tax = (subtotal - discount) * taxRate
  const total = subtotal - discount + shipping + tax
  const itemCount = items.reduce((sum, item) => sum + item.quantity, 0)

  function setQuantity(id: string, quantity: number) {
    setItems((current) => current.map((item) => (item.id === id ? { ...item, quantity } : item)))
  }

  function remove(item: LineItem) {
    setItems((current) => current.filter((other) => other.id !== item.id))
    toast(`Removed ${item.name}`)
    // The button that had focus is gone; move focus to the cart heading.
    headingRef.current?.focus()
  }

  function applyPromo(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const code = String(new FormData(event.currentTarget).get('promo')).trim().toUpperCase()
    const rate = promoCodes[code]
    if (rate !== undefined) {
      setPromo({ code, rate })
      setPromoError(null)
    } else {
      setPromoError(code ? `${code} isn’t a valid code.` : 'Enter a promo code.')
    }
  }

  if (items.length === 0) {
    return (
      <Card as="section" aria-labelledby="shopping-cart-empty" padding="xl" textAlign="center">
        <Stack gap="md" align="center">
          <ShoppingBag aria-hidden className={styles.emptyIcon} />
          <Heading as="h2" id="shopping-cart-empty" fontSize="lg">
            Your bag is empty
          </Heading>
          <Body margin="none" color="text-muted">
            Saved items and recently viewed gear are waiting in your account.
          </Body>
          <Button as="a" href="#shopping-cart-shop" variant="primary">
            Continue shopping
          </Button>
        </Stack>
      </Card>
    )
  }

  return (
    <section aria-labelledby="shopping-cart-title" className={styles.root}>
      <div className={styles.layout}>
        <Stack gap="md">
          <Stack direction="row" justify="space-between" align="baseline" gap="sm" wrap="wrap">
            <Heading as="h2" id="shopping-cart-title" ref={headingRef} tabIndex={-1} fontSize="xl">
              Your bag
            </Heading>
            <Text fontSize="sm" color="text-muted">
              {itemCount} {itemCount === 1 ? 'item' : 'items'}
            </Text>
          </Stack>
          <ul className={styles.items}>
            {items.map((item) => (
              <li key={item.id} className={styles.item}>
                <div className={styles.art}>
                  <item.icon aria-hidden />
                </div>
                <Stack gap="xxs" dangerouslySetClassName={styles.info}>
                  <Text fontWeight="semibold">{item.name}</Text>
                  <Text fontSize="sm" color="text-muted">
                    {item.variant}
                  </Text>
                  <Text fontSize="sm" color="text-muted">
                    {money.format(item.price)} each
                  </Text>
                </Stack>
                <Text fontWeight="semibold" dangerouslySetClassName={styles.lineTotal}>
                  {money.format(item.price * item.quantity)}
                </Text>
                <Stack direction="row" justify="space-between" align="center" gap="sm" dangerouslySetClassName={styles.controls}>
                  <Stepper item={item} onChange={(quantity) => setQuantity(item.id, quantity)} />
                  <Button type="button" variant="ghost" size="sm" aria-label={`Remove ${item.name}`} onClick={() => remove(item)}>
                    <Trash2 aria-hidden className={styles.icon} />
                    Remove
                  </Button>
                </Stack>
              </li>
            ))}
          </ul>
        </Stack>

        <Card as="aside" aria-labelledby="shopping-cart-summary" padding="lg" backgroundColor="bg-subtle" borderRadius="xl">
          <Stack gap="md">
            <Heading as="h3" id="shopping-cart-summary" fontSize="md">
              Order summary
            </Heading>

            <FreeShipping subtotal={subtotal} />

            <Stack as="form" gap="xs" onSubmit={applyPromo} aria-label="Promo code" noValidate>
              {promo ? (
                <Stack direction="row" justify="space-between" align="center" gap="sm">
                  <Text fontSize="sm" color="success-text" role="status">
                    <Check aria-hidden className={styles.icon} /> {promo.code} applied: {promo.rate * 100}% off
                  </Text>
                  <Button type="button" variant="link" size="sm" onClick={() => setPromo(null)}>
                    Remove
                  </Button>
                </Stack>
              ) : (
                <Field name="promo" invalid={promoError !== null}>
                  <Field.Label>Promo code</Field.Label>
                  <Stack direction="row" gap="sm">
                    <Field.Control
                      placeholder="TRAIL10"
                      autoComplete="off"
                      autoCapitalize="characters"
                      onValueChange={() => setPromoError(null)}
                    />
                    <Button type="submit" dangerouslySetClassName={styles.apply}>
                      Apply
                    </Button>
                  </Stack>
                  {promoError ? (
                    <Field.Error match>{promoError}</Field.Error>
                  ) : (
                    <Field.Description>Members get TRAIL10 for 10% off.</Field.Description>
                  )}
                </Field>
              )}
            </Stack>

            <Separator />

            <dl className={styles.summary}>
              <SummaryRow label="Subtotal" value={money.format(subtotal)} />
              {promo && <SummaryRow label={`Discount (${promo.code})`} value={`−${money.format(discount)}`} />}
              <SummaryRow label="Shipping" value={shipping === 0 ? 'Free' : money.format(shipping)} />
              <SummaryRow label="Estimated tax" value={money.format(tax)} />
              <SummaryRow label="Total" value={money.format(total)} emphasis />
            </dl>

            <Button as="a" href="#shopping-cart-checkout" variant="primary" size="lg" dangerouslySetClassName={styles.checkout}>
              Check out
            </Button>
          </Stack>
        </Card>
      </div>
    </section>
  )
}

function Stepper({ item, onChange }: { item: LineItem; onChange: (quantity: number) => void }) {
  return (
    <fieldset aria-label={`Quantity of ${item.name}`} className={styles.stepper}>
      <button
        type="button"
        aria-label={`Decrease quantity of ${item.name}`}
        disabled={item.quantity <= 1}
        onClick={() => onChange(item.quantity - 1)}
      >
        <Minus aria-hidden />
      </button>
      <output aria-live="polite" className={styles.quantity}>
        {item.quantity}
      </output>
      <button
        type="button"
        aria-label={`Increase quantity of ${item.name}`}
        disabled={item.quantity >= maxQuantity}
        onClick={() => onChange(item.quantity + 1)}
      >
        <Plus aria-hidden />
      </button>
    </fieldset>
  )
}

function FreeShipping({ subtotal }: { subtotal: number }) {
  const remaining = freeShippingFrom - subtotal
  return (
    <Stack gap="xs">
      <BodySmall margin="none" aria-live="polite">
        {remaining > 0 ? (
          <>
            Add <strong>{money.format(remaining)}</strong> more for free shipping.
          </>
        ) : (
          'Your order ships free.'
        )}
      </BodySmall>
      <div aria-hidden className={styles.progress}>
        <div className={styles.progressFill} style={{ width: `${Math.min(subtotal / freeShippingFrom, 1) * 100}%` }} />
      </div>
    </Stack>
  )
}

function SummaryRow({ label, value, emphasis }: { label: string; value: string; emphasis?: boolean }) {
  return (
    <div className={emphasis ? styles.totalRow : styles.row}>
      <dt>{label}</dt>
      <dd>{value}</dd>
    </div>
  )
}
