import { pages } from '../../app/nav'

/**
 * What the homepage says, shared by the page and its Markdown representation
 * (agents/homepage.ts), so the two can't drift. The displayed install command
 * and example are the same values the copy buttons copy.
 */

export const tagline = 'Composable React components and design tokens for building interfaces.'

export const quickStartIntro = 'Install the package in a React 19.3 app. Import the stylesheet once, then compose your first interface.'

export const installCommands = {
  Bun: 'bun add @blocks/design-system',
  npm: 'npm install @blocks/design-system',
} as const

export type PackageManager = keyof typeof installCommands

export const exampleFile = 'actions.tsx'

export const exampleSource = `import { Button, Stack } from '@blocks/design-system'
import '@blocks/design-system/styles.css'

export function Actions() {
  return (
    <Stack direction="row" gap="md">
      <Button variant="primary">Save</Button>
      <Button>Cancel</Button>
    </Stack>
  )
}`

/** The assembly studies, in sequence. Each is a transparent WebP in public/home. */
export const studies = [
  {
    name: 'Interlock',
    src: '/home/study-1.webp',
    alt: 'An ivory arch bridges a fluted lavender column and a charcoal pier. A dark sphere rests above a flight of blue steps.',
  },
  {
    name: 'Ascent',
    src: '/home/study-2.webp',
    alt: 'A pale staircase climbs toward a lavender arch on a charcoal column, beside an indigo sphere.',
  },
  {
    name: 'Counterweight',
    src: '/home/study-3.webp',
    alt: 'An indigo sphere rests on stacked ivory discs above a lavender arch and a dark plinth.',
  },
] as const

/** The rendered artwork's intrinsic size, reserved before it loads. */
export const studySize = { width: 960, height: 760 }

export const links = {
  installation: '/getting-started/installation',
  agents: '/agents',
  tokens: '/foundations/tokens',
  typography: '/foundations/typography-and-fonts',
  // There is no component index, so the first component in the nav.
  components: pages.find((page) => page.href.startsWith('/components/'))?.href ?? '/components/box',
} as const

/** The system index: a card for each part of the system, linking to its docs page. */
export const references = [
  { id: 'color', title: 'Color tokens', description: 'Semantic colors for surfaces, text, and interactive states.', href: links.tokens },
  { id: 'type', title: 'Typography', description: 'Type scales, font families, and the rhythm of a page.', href: links.typography },
  { id: 'components', title: 'Components', description: 'React primitives for controls, layouts, and navigation.', href: links.components },
] as const
