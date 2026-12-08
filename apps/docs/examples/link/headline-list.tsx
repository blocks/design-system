import { Heading, Link, Stack, Text } from '@blocks/design-system'

const stories = [
  { slug: 'waxing-canvas', title: 'Rewaxing a canvas pouch', date: 'Dec 2' },
  { slug: 'enamel-care', title: 'Why enamel chips, and why it’s fine', date: 'Nov 18' },
  { slug: 'beeswax', title: 'A season with Hollow Pine’s bees', date: 'Nov 4' },
]

// Titles in a list read as links from their placement, so they underline only
// under the pointer, which confirms the target before a click.
export default function HeadlineList() {
  return (
    <Stack as="ul" gap="md" padding="none" margin="none" aria-label="Journal">
      {stories.map((story) => (
        <Stack as="li" key={story.slug} gap="xxs">
          <Heading as="h3" fontSize="md" margin="none">
            <Link href={`#${story.slug}`} color="text" decoration="hover">
              {story.title}
            </Link>
          </Heading>
          <Text fontSize="sm" color="text-muted">
            {story.date}
          </Text>
        </Stack>
      ))}
    </Stack>
  )
}
