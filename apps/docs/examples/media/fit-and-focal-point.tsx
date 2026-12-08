import { Grid, Media, MediaImage, Stack, Text } from '@blocks/design-system'

const photo = '/examples/north-bound-goods/cabin-season-800.webp'

const frames = [
  { caption: 'cover, centered', fit: 'cover', focalPoint: undefined },
  { caption: 'cover, focalPoint="70% 77%"', fit: 'cover', focalPoint: '70% 77%' },
  { caption: 'contain', fit: 'contain', focalPoint: undefined },
] as const

// One wide photograph in three square frames. `cover` crops, and the focal
// point decides what the crop keeps; `contain` shows the whole image.
export default function FitAndFocalPoint() {
  return (
    <Grid columns={{ base: 1, sm: 3 }} gap="lg">
      {frames.map(({ caption, fit, focalPoint }) => (
        <Stack key={caption} as="figure" gap="sm" margin="none">
          <Media aspectRatio={1} borderRadius="md" backgroundColor="bg-subtle">
            <MediaImage src={photo} width={800} height={400} alt="" fit={fit} focalPoint={focalPoint} />
          </Media>
          <Text as="figcaption" fontSize="sm" color="text-muted">
            {caption}
          </Text>
        </Stack>
      ))}
    </Grid>
  )
}
