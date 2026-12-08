import { Body, Button, Container, Heading, Media, MediaImage, MediaOverlay, Stack, Text } from '@blocks/design-system'
import { winterSlide } from './catalog'
import styles from './cabin-season.module.css'
import theme from './theme.module.css'

// North Bound Goods' "Cabin season." hero: one winter slide of the
// storefront's slideshow. Media crops the photograph and layers the copy over
// it; the gradient, type and image come from the storefront.
export default function CabinSeason() {
  const { image, label } = winterSlide
  return (
    <Media
      as="section"
      aria-labelledby="cabin-season-title"
      aspectRatio={{ base: '4 / 5', sm: '4 / 3', lg: '2 / 1' }}
      dangerouslySetClassName={theme.theme}
    >
      <MediaImage
        src={image.src}
        srcSet={image.srcSet}
        sizes="100vw"
        width={image.width}
        height={image.height}
        alt={image.alt}
        focalPoint={image.focalPoint}
      />
      {/* Decorative: darkens the left of the photograph behind the copy. */}
      <MediaOverlay aria-hidden dangerouslySetClassName={styles.scrim} />
      <MediaOverlay display="flex" alignItems="center" paddingY="xl" dangerouslySetClassName={theme.onPhoto}>
        {/* The copy shares the page's gutter; the photograph bleeds past it. */}
        <Container>
          <Stack gap="lg" align="start" dangerouslySetClassName={styles.copy}>
          <Text as="p" fontSize="xs" fontWeight="semibold" margin="none" dangerouslySetClassName={theme.eyebrow}>
            {label}
          </Text>
          <Heading as="h2" id="cabin-season-title" fontSize="xxxl" fontWeight="body" margin="none">
            Cabin <em>season.</em>
          </Heading>
          <Body margin="none">
            Wool, wax and leather from small workshops, made for long evenings by the stove.
          </Body>
          <Button as="a" href="#winter-edit" variant="primary" size="lg">
            Shop the winter edit
          </Button>
          </Stack>
        </Container>
      </MediaOverlay>
    </Media>
  )
}
