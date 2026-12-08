import { Body, Grid, Link, Stack, Text } from '@blocks/design-system'

const sections = ['Winter edit', 'Home', 'Stationery', 'Gifts']

// The same links two ways. In running text the default underline marks a
// link among words. In a navigation bar or beside a shelf, placement already
// says "link", so the quiet treatment drops the underline, even on hover.
export default function Decoration() {
  return (
    <Grid columns={{ base: 1, sm: 2 }} gap="xl">
      <Stack gap="sm">
        <Text fontSize="xs" fontWeight="semibold" color="text-muted">
          Default: underline
        </Text>
        <Body margin="none">
          Our bookmarks are cut from offcuts of <Link href="#vegetable-tanned">vegetable-tanned leather</Link> and stitched
          by hand. <Link href="#care">Caring for leather</Link> takes a minute a season.
        </Body>
      </Stack>
      <Stack gap="sm">
        <Text fontSize="xs" fontWeight="semibold" color="text-muted">
          Quiet: decoration="none"
        </Text>
        <Stack as="nav" aria-label="Shop" direction="row" gap="lg" wrap="wrap">
          {sections.map((section) => (
            <Link key={section} href={`#${section.toLowerCase().replace(' ', '-')}`} color="text" decoration="none">
              {section}
            </Link>
          ))}
        </Stack>
        <Link href="#all-goods" color="text" fontSize="sm" fontWeight="medium" decoration="none">
          Browse all goods
        </Link>
      </Stack>
    </Grid>
  )
}
