import { Box, Button, Stack } from '@blocks/design-system'

// A Server Component: a native form submits with no JavaScript at all.
export default function SaveStation() {
  return (
    <Stack as="form" action="/components/button" method="get" gap="sm" aria-label="Station name">
      <Box as="label" htmlFor="station-name">
        Station name
      </Box>
      <Box as="input" id="station-name" name="station" defaultValue="Mount Hood" padding="xs" border="default" />
      <Stack direction="row" gap="sm">
        <Button type="submit" variant="primary">
          Save station
        </Button>
        <Button as="a" href="/components/button#variants" variant="ghost">
          See all variants
        </Button>
      </Stack>
    </Stack>
  )
}
