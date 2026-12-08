import { Grid, Media, MediaImage } from '@blocks/design-system'

const photos = [
  { name: 'cat-bookmark', alt: 'Cat leather bookmark' },
  { name: 'enamel-mug', alt: 'Speckled enamel mug' },
  { name: 'beeswax-candle', alt: 'Beeswax pillar candle' },
  { name: 'canvas-pouch', alt: 'Waxed canvas pouch' },
]

// A template that becomes a count: as many 7rem columns as fit on smaller
// screens, then exactly four from lg.
export default function GalleryColumns() {
  return (
    <Grid as="ul" columns={{ base: 'repeat(auto-fill, minmax(7rem, 1fr))', lg: 4 }} gap="sm" padding="none" margin="none" aria-label="Winter edit photos">
      {photos.map((photo) => (
        <Media key={photo.name} as="li" aspectRatio="1 / 1.07" borderRadius="md">
          <MediaImage src={`/examples/north-bound-goods/${photo.name}-480.webp`} width={480} height={514} alt={photo.alt} />
        </Media>
      ))}
    </Grid>
  )
}
