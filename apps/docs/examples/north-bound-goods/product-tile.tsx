'use client'

import { Box, Button, Link, Media, Stack, Text } from '@blocks/design-system'
import { Heart } from 'lucide-react'
import { useId, useState } from 'react'
import { type Product, products } from './catalog'
import styles from './product-tile.module.css'
import theme from './theme.module.css'

export interface ProductTileProps {
  product: Product
  saved: boolean
  onSavedChange: (saved: boolean) => void
}

// A shelf tile: a cropped product photograph with a Save toggle in its corner,
// then the maker, a link to the product and the price. The link and the
// toggle are separate controls; saving never navigates.
export function ProductTile({ product, saved, onSavedChange }: ProductTileProps) {
  const id = useId()
  return (
    <Stack as="article" gap="md" aria-labelledby={id}>
      <Media aspectRatio="1 / 1.07" borderRadius="md" backgroundColor="bg-subtle">
        <Media.Image
          src={product.image.src}
          srcSet={product.image.srcSet}
          sizes="(min-width: 64rem) 20rem, (min-width: 40rem) 33vw, 50vw"
          width={product.image.width}
          height={product.image.height}
          alt={product.image.alt}
          loading="lazy"
        />
        <Media.Overlay placement="top-end" padding="md">
          {/* The name stays the same; aria-pressed says whether it's saved. */}
          <Button
            aria-label={`Save ${product.name}`}
            aria-pressed={saved}
            onClick={() => onSavedChange(!saved)}
            borderRadius="circle"
            dangerouslySetClassName={styles.save}
          >
            <Heart aria-hidden className={styles.heart} />
          </Button>
        </Media.Overlay>
      </Media>
      <Stack gap="xxs">
        <Text fontSize="sm" color="text-muted">
          {product.maker}
        </Text>
        <Link id={id} href={`#${product.slug}`} color="text" fontWeight="medium">
          {product.name}
        </Link>
        <Text fontSize="sm">{product.price}</Text>
      </Stack>
    </Stack>
  )
}

// The Cat Leather Bookmark on its own. The storefront owns the saved state
// (and where it's persisted); the tile only reports changes.
export default function BookmarkTile() {
  const [saved, setSaved] = useState(false)
  const [bookmark] = products
  if (!bookmark) return null
  return (
    <Box maxWidth="sm" padding="lg" dangerouslySetClassName={theme.theme}>
      <ProductTile product={bookmark} saved={saved} onSavedChange={setSaved} />
    </Box>
  )
}
