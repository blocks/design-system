'use client'

import {
  BodySmall,
  Button,
  Grid,
  Heading,
  InputLabel,
  InputSelect,
  Label,
  Link,
  Media,
  Radio,
  RadioGroup,
  Stack,
  Text,
  toastSuccess,
} from '@blocks/design-system'
import { ChevronDown, ShoppingBag, Star } from 'lucide-react'
import { type FormEvent, useId, useState } from 'react'
import styles from './product-page.module.css'

type View = 'front' | 'back' | 'detail' | 'packed'

const views: { value: View; label: string }[] = [
  { value: 'front', label: 'Front' },
  { value: 'back', label: 'Back' },
  { value: 'detail', label: 'Zip detail' },
  { value: 'packed', label: 'Packed in its pocket' },
]

const colors = [
  { value: 'spruce', label: 'Spruce' },
  { value: 'ochre', label: 'Ochre' },
  { value: 'glacier', label: 'Glacier' },
  { value: 'basalt', label: 'Basalt' },
] as const

type Color = (typeof colors)[number]['value']

const sizes = [
  { value: 'XS', inStock: true },
  { value: 'S', inStock: true },
  { value: 'M', inStock: true },
  { value: 'L', inStock: true },
  { value: 'XL', inStock: false },
  { value: 'XXL', inStock: true },
]

const policies = [
  { title: 'Shipping', body: 'Free 3–5 day shipping on orders over $150. Ships from Bend, Oregon, within one business day.' },
  { title: 'Returns', body: 'Return unworn gear within 60 days for a full refund. Worn it on a trip and it failed? We repair it for free.' },
  {
    title: 'Materials and care',
    body: 'Recycled nylon ripstop shell with a PFC-free finish, 120 g recycled synthetic fill. 480 g in size M. Machine wash cold.',
  },
]

const rating = 4.6

// A product detail page: a drawn gallery, color and size choices, quantity
// and an Add to bag that confirms with a toast. The art is app-owned SVG;
// Media frames it, in the large view and in each thumbnail button.
export default function ProductPage() {
  const [view, setView] = useState<View>('front')
  const [color, setColor] = useState<Color>('spruce')
  const [size, setSize] = useState<string | null>(null)
  const [quantity, setQuantity] = useState('1')
  const [sizeMissing, setSizeMissing] = useState(false)
  const id = useId()

  const colorLabel = colors.find((option) => option.value === color)?.label
  const viewLabel = views.find((option) => option.value === view)?.label

  function addToBag(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (!size) {
      setSizeMissing(true)
      return
    }
    toastSuccess('Added to your bag', { description: `${quantity} × Ridgeline insulated jacket, ${colorLabel}, size ${size}` })
  }

  return (
    <article aria-labelledby={`${id}-name`} className={styles.root}>
      <div className={styles.layout}>
        <Stack gap="sm">
          <Media aspectRatio={1} padding="xl" borderRadius="xl" backgroundColor="bg-subtle">
            <JacketArt view={view} color={color} label={`Ridgeline insulated jacket in ${colorLabel}, ${viewLabel?.toLowerCase()}`} />
          </Media>
          <Grid columns={4} gap="sm">
            {views.map((option) => (
              <Media
                key={option.value}
                as="button"
                type="button"
                aria-label={option.label}
                aria-pressed={view === option.value}
                onClick={() => setView(option.value)}
                aspectRatio={1}
                padding="sm"
                borderRadius="md"
                backgroundColor="bg-subtle"
                dangerouslySetClassName={styles.thumbnail}
              >
                <JacketArt view={option.value} color={color} />
              </Media>
            ))}
          </Grid>
        </Stack>

        <Stack as="form" gap="lg" onSubmit={addToBag} aria-label="Choose options">
          <Stack gap="sm">
            <Text fontSize="xs" fontWeight="semibold" color="text-muted">
              Northfold Outfitters
            </Text>
            <Heading as="h2" id={`${id}-name`} fontSize="xl">
              Ridgeline insulated jacket
            </Heading>
            <Stack direction="row" gap="sm" align="center" wrap="wrap">
              <Stars value={rating} />
              <Link href="#product-page-reviews" fontSize="sm">
                {rating} · 214 reviews
              </Link>
            </Stack>
            <Text fontSize="xl" fontWeight="semibold">
              $248
            </Text>
            <BodySmall margin="none" color="text-muted">
              Synthetic insulation that stays warm when it’s wet, in a shell that packs into its own chest pocket.
            </BodySmall>
          </Stack>

          <fieldset className={styles.fieldset}>
            <legend className={styles.legend}>
              Color: <Text fontWeight="body">{colorLabel}</Text>
            </legend>
            <div className={styles.swatches}>
              {colors.map((option) => (
                <label key={option.value} className={styles.swatch}>
                  <input
                    type="radio"
                    name="color"
                    value={option.value}
                    checked={color === option.value}
                    onChange={() => setColor(option.value)}
                    className={styles.visuallyHidden}
                  />
                  <span aria-hidden className={`${styles.chip} ${styles[option.value]}`} />
                  <span className={styles.visuallyHidden}>{option.label}</span>
                </label>
              ))}
            </div>
          </fieldset>

          <Stack gap="sm">
            <Stack direction="row" justify="space-between" align="baseline">
              <InputLabel id={`${id}-size`}>Size</InputLabel>
              <Link href="#product-page-size-guide" fontSize="sm">
                Size guide
              </Link>
            </Stack>
            <RadioGroup
              aria-labelledby={`${id}-size`}
              aria-describedby={`${id}-size-note`}
              value={size}
              onValueChange={(value) => {
                setSize(String(value))
                setSizeMissing(false)
              }}
              dangerouslySetClassName={styles.sizes}
            >
              {sizes.map((option) => (
                <Radio key={option.value} value={option.value} disabled={!option.inStock} dangerouslySetClassName={styles.sizeInput}>
                  {option.value}
                  {!option.inStock && <span className={styles.visuallyHidden}>, sold out</span>}
                </Radio>
              ))}
            </RadioGroup>
            {sizeMissing ? (
              <BodySmall id={`${id}-size-note`} role="alert" margin="none" color="danger-text">
                Choose a size to add the jacket to your bag.
              </BodySmall>
            ) : (
              <BodySmall id={`${id}-size-note`} margin="none" color="text-muted">
                XL is sold out. Fits true to size with room for a fleece.
              </BodySmall>
            )}
          </Stack>

          <Stack direction="row" gap="md" align="end">
            <Stack gap="xs">
              <Label htmlFor={`${id}-quantity`}>Quantity</Label>
              <InputSelect id={`${id}-quantity`} size="lg" value={quantity} onChange={(event) => setQuantity(event.target.value)}>
                {['1', '2', '3', '4'].map((count) => (
                  <option key={count}>{count}</option>
                ))}
              </InputSelect>
            </Stack>
            <Button type="submit" variant="primary" size="lg" dangerouslySetClassName={styles.addToBag}>
              <ShoppingBag aria-hidden className={styles.icon} />
              Add to bag
            </Button>
          </Stack>

          <div className={styles.details}>
            {policies.map((policy) => (
              <details key={policy.title}>
                <summary>
                  {policy.title}
                  <ChevronDown aria-hidden className={styles.chevron} />
                </summary>
                <BodySmall margin="none" color="text-muted">
                  {policy.body}
                </BodySmall>
              </details>
            ))}
          </div>
        </Stack>
      </div>
    </article>
  )
}

function Stars({ value }: { value: number }) {
  return (
    <span role="img" aria-label={`Rated ${value} out of 5`} className={styles.stars}>
      {[1, 2, 3, 4, 5].map((star) => (
        <Star key={star} aria-hidden className={star <= Math.round(value) ? styles.starFilled : styles.star} />
      ))}
    </span>
  )
}

// App-owned product art. With a label it's an image; without, decoration.
function JacketArt({ view, color, label }: { view: View; color: Color; label?: string }) {
  return (
    <svg
      viewBox="0 0 160 160"
      role={label ? 'img' : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
      className={`${styles.art} ${styles[color]}`}
    >
      {view === 'front' && (
        <>
          <path d="M58 30 L80 38 L102 30 L128 42 L144 100 L128 106 L118 74 L118 138 Q80 144 42 138 L42 74 L32 106 L16 100 L32 42 Z" />
          <path className={styles.shade} d="M58 30 Q80 18 102 30 L96 40 Q80 33 64 40 Z" />
          <path className={styles.seam} d="M42 58 H118 M42 78 H118 M42 98 H118 M42 118 H118 M50 102 L58 120 M110 102 L102 120" />
          <path className={styles.zip} d="M80 38 V140" />
        </>
      )}
      {view === 'back' && (
        <>
          <path d="M58 30 L80 34 L102 30 L128 42 L144 100 L128 106 L118 74 L118 138 Q80 144 42 138 L42 74 L32 106 L16 100 L32 42 Z" />
          <path className={styles.shade} d="M58 32 Q80 4 102 32 Q80 44 58 32 Z" />
          <path className={styles.seam} d="M42 58 H118 M42 78 H118 M42 98 H118 M42 118 H118" />
        </>
      )}
      {view === 'detail' && (
        <>
          <rect x="12" y="12" width="136" height="136" rx="16" />
          <path className={styles.seam} d="M12 44 H148 M12 80 H148 M12 116 H148" />
          <path className={styles.teeth} d="M80 12 V148" />
          <rect className={styles.pull} x="72" y="56" width="16" height="34" rx="6" />
        </>
      )}
      {view === 'packed' && (
        <>
          <rect x="44" y="46" width="72" height="92" rx="26" />
          <path className={styles.seam} d="M48 76 H112 M46 104 H114" />
          <path className={styles.cord} d="M66 46 Q80 22 94 46" />
          <rect className={styles.pull} x="74" y="26" width="12" height="14" rx="4" />
        </>
      )}
    </svg>
  )
}
