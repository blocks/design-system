import { Body, Container, Grid, Heading, Link, Media, MediaImage, Stack, Text } from '@blocks/design-system'
import { winterSlide } from './catalog'
import theme from './theme.module.css'

// The storefront's "about" band: a photograph beside the story from md up,
// stacked above it on a phone. One breakpoint object mixes a column count
// with a template.
export default function MakerStory() {
  const { image } = winterSlide
  return (
    <div className={theme.theme}>
      <Container as="section" aria-labelledby="maker-story-title" paddingY="xl">
        <Grid columns={{ base: 1, md: 'minmax(0, 1.15fr) minmax(0, 1fr)' }} gap="xl" alignItems="center">
          <Media aspectRatio="4 / 3" borderRadius="md">
            <MediaImage
              src={image.src}
              srcSet={image.srcSet}
              sizes="(min-width: 48rem) 50vw, 100vw"
              width={image.width}
              height={image.height}
              alt="The workshop cabin in the snow at dusk"
              focalPoint={image.focalPoint}
              loading="lazy"
            />
          </Media>
          <Stack gap="md" align="start">
            <Text as="p" fontSize="xs" fontWeight="semibold" color="text-muted" margin="none" dangerouslySetClassName={theme.eyebrow}>
              Our makers
            </Text>
            <Heading as="h2" id="maker-story-title" fontSize="xxl" fontWeight="body" margin="none">
              Made in small batches, <em>close to home.</em>
            </Heading>
            <Body margin="none" color="text-muted">
              Every piece comes from a workshop within a day’s drive of our door: leather from Ark Colour Design, enamel
              from Fieldhouse, wax from Hollow Pine’s own hives.
            </Body>
            <Link href="#about" color="text" fontWeight="medium" decoration="none">
              Meet North Bound Goods →
            </Link>
          </Stack>
        </Grid>
      </Container>
    </div>
  )
}
