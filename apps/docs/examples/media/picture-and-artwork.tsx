import { Grid, Media, MediaImage } from '@blocks/design-system'

const images = '/examples/north-bound-goods'

// Media.Image can stand in for a <picture>'s <img>: the sources still choose
// the file and the frame still crops it. Anything else, like inline SVG
// artwork, is centered in the frame's padding.
export default function PictureAndArtwork() {
  return (
    <Grid columns={2} gap="lg">
      <Media as="figure" aspectRatio="4 / 5" borderRadius="md" margin="none">
        <picture>
          <source media="(min-width: 64rem)" srcSet={`${images}/enamel-mug-960.webp`} />
          <MediaImage src={`${images}/enamel-mug-480.webp`} width={480} height={514} alt="A white speckled enamel mug" />
        </picture>
      </Media>
      <Media aspectRatio="4 / 5" borderRadius="md" padding="xl" backgroundColor="bg-subtle">
        <svg viewBox="0 0 100 100" role="img" aria-label="A drawn pine tree" width="100%">
          <path d="M50 8 L80 60 H62 L86 92 H14 L38 60 H20 Z" fill="currentColor" />
        </svg>
      </Media>
    </Grid>
  )
}
