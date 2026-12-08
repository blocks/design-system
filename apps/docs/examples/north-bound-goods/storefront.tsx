'use client'

import { Container, Grid, Heading, Link, Stack } from '@blocks/design-system'
import { useState } from 'react'
import CabinSeason from './cabin-season'
import { products } from './catalog'
import MakerStory from './maker-story'
import { ProductTile } from './product-tile'
import styles from './storefront.module.css'
import theme from './theme.module.css'

// The top of the North Bound Goods storefront: the hero, the winter shelf and
// the maker story. The photograph runs edge to edge; the hero copy and the
// sections below share one Container column, so they line up at every width.
export default function Storefront() {
  // The storefront owns saved items; a real one would persist them.
  const [saved, setSaved] = useState<ReadonlySet<string>>(new Set())

  function setProductSaved(slug: string, isSaved: boolean) {
    setSaved((current) => {
      const next = new Set(current)
      if (isSaved) next.add(slug)
      else next.delete(slug)
      return next
    })
  }

  return (
    <div className={theme.theme}>
      <CabinSeason />
      <Container as="section" aria-labelledby="winter-edit" paddingY="xl">
        <Stack direction="row" justify="space-between" align="baseline" wrap="wrap" gap="md" marginBottom="lg">
          <Heading as="h2" id="winter-edit" fontSize="xxl" fontWeight="body" margin="none">
            The winter edit
          </Heading>
          <Link href="#all-goods" color="text" fontSize="sm" fontWeight="medium" decoration="none">
            Browse all goods
          </Link>
        </Stack>
        <Grid as="ul" columns={{ base: 2, md: 4 }} gap="lg" padding="none" margin="none" dangerouslySetClassName={styles.shelf}>
          {products.map((product) => (
            <li key={product.slug}>
              <ProductTile
                product={product}
                saved={saved.has(product.slug)}
                onSavedChange={(isSaved) => setProductSaved(product.slug, isSaved)}
              />
            </li>
          ))}
        </Grid>
      </Container>
      <MakerStory />
    </div>
  )
}
