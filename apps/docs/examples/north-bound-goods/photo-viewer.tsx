'use client'

import { Grid, Media, Modal, Text } from '@blocks/design-system'
import { products } from './catalog'
import styles from './photo-viewer.module.css'
import theme from './theme.module.css'

// The winter edit's photographs. Each thumbnail opens its own extra-large
// dialog, so closing it returns focus to the thumbnail that opened it. The
// viewer shows the whole photograph with fit="contain", letterboxed on the
// brand's paper color: portrait on a phone, wide from md.
export default function PhotoViewer() {
  return (
    <Grid as="ul" columns={{ base: 2, md: 4 }} gap="md" padding="lg" dangerouslySetClassName={`${theme.theme} ${styles.grid}`}>
      {products.map((product) => (
        <li key={product.slug}>
          <Modal>
            <Modal.Trigger
              render={
                <Media
                  as="button"
                  type="button"
                  width="full"
                  aspectRatio="1 / 1.07"
                  borderRadius="md"
                  backgroundColor="bg-subtle"
                  dangerouslySetClassName={styles.thumbnail}
                />
              }
              aria-label={`View the photo of the ${product.name}`}
            >
              <Media.Image {...product.image} alt="" sizes="(min-width: 48rem) 12rem, 45vw" loading="lazy" />
            </Modal.Trigger>
            <Modal.Content size="xl" dangerouslySetClassName={theme.theme}>
              <Modal.Header>{product.name}</Modal.Header>
              <Modal.Body>
                <Media aspectRatio={{ base: '1 / 1.07', md: '16 / 9' }} borderRadius="md" backgroundColor="bg-subtle">
                  <Media.Image {...product.image} fit="contain" sizes="(min-width: 64rem) 60rem, 90vw" />
                </Media>
                <Text as="p" fontSize="sm" color="text-muted" marginTop="sm" marginBottom="none">
                  {product.maker} · {product.price}
                </Text>
              </Modal.Body>
            </Modal.Content>
          </Modal>
        </li>
      ))}
    </Grid>
  )
}
