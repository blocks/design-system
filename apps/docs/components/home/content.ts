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

/**
 * The assembly studies, in sequence: transparent WebPs in public/home,
 * rendered by art/studies.py. 1-3 are the Blocks Sites originals.
 */
const studyList: [name: string, alt: string][] = [
  ['Interlock', 'An ivory arch bridges a fluted lavender column and a charcoal pier. A dark sphere rests above a flight of blue steps.'],
  ['Ascent', 'A pale staircase climbs toward a lavender arch on a charcoal column, beside an indigo sphere.'],
  ['Counterweight', 'An indigo sphere rests on stacked ivory discs above a lavender arch and a dark plinth.'],
  ['Threshold', 'Two charcoal piers carry an ivory lintel topped by a lavender drum. A blue sphere rests between the piers, behind low lavender steps.'],
  ['Cantilever', "An ivory slab reaches out from a charcoal pier, with a blue sphere at its far end and a lavender drum above the pier. Lavender steps climb the pier's face."],
  ['Keystone', 'A broad ivory arch shelters a blue sphere in its doorway and carries a charcoal block crowned by a small lavender drum.'],
  ['Plinth', 'A stepped plinth of charcoal, lavender and ivory tiers holds a blue drum and an ivory sphere. Small ivory steps meet the lowest tier.'],
  ['Colonnade', 'Four fluted ivory columns carry a charcoal beam with a lavender block at one end and a blue sphere at the other.'],
  ['Aqueduct', 'Two lavender arches side by side carry an ivory slab with a charcoal sphere and a blue drum on top.'],
  ['Balance', 'A long ivory beam balances on a charcoal post over a lavender disc, with a blue sphere at one end and a lavender block at the other.'],
  ['Belvedere', 'Ivory steps climb the face of a charcoal tower crowned by a lavender arch. A blue sphere rests on the ground beside them.'],
  ['Cascade', 'A tall flight of ivory steps rises to a charcoal pier holding an ivory sphere, beside a shorter lavender flight that climbs to a blue block.'],
  ['Corbel', 'Slabs of charcoal, ivory, lavender and ivory each step out past the one below, with a blue sphere on the top slab.'],
  ['Gateway', 'Lavender steps pass through a charcoal arch to an ivory landing where a blue sphere waits.'],
  ['Landing', 'Ivory steps lead onto a low charcoal platform holding a blue sphere and a lavender drum.'],
  ['Loggia', 'Three small ivory arches in a row carry a charcoal slab with a lavender drum and a blue sphere.'],
  ['Meridian', 'A thin charcoal fin stands on an ivory disc between a blue sphere and a lavender sphere, a small lavender drum on its top.'],
  ['Orbit', 'A large ivory sphere sits on a charcoal drum between a small blue sphere and a slim lavender column with a blue sphere on top.'],
  ['Parapet', 'A charcoal wall with ivory battlements, lavender steps climbing its face and a blue sphere at its foot.'],
  ['Pavilion', 'Four lavender columns stand between a charcoal base and an ivory roof, with a blue sphere inside and a lavender drum on top.'],
  ['Pivot', 'An ivory slab balances on a charcoal sphere set on a lavender disc, carrying a blue sphere and a lavender drum.'],
  ['Portico', 'Ivory steps rise to a podium where three lavender columns carry a charcoal beam with a blue sphere on top.'],
  ['Rotunda', 'A fluted ivory drum on a charcoal base, with a lavender cornice and a blue sphere crowning it.'],
  ['Terrace', 'Terraces of charcoal, lavender and ivory step back and up, with small ivory steps at the front and a blue sphere on the top terrace.'],
  ['Tower', 'A tower of a charcoal block, a lavender drum, an ivory block and a blue sphere, with low ivory steps and a charcoal sphere at its foot.'],
  ['Vault', 'A deep lavender vault holds a charcoal sphere in its mouth and carries an ivory block and a blue drum on its roof.'],
  ['Ziggurat', 'A stepped ziggurat of ivory, lavender, ivory and charcoal tiers, with a blue sphere on top and small charcoal steps at the front.'],
  ['Datum', 'An ivory cube on a charcoal cube with a blue sphere on top, beside a tall lavender drum and a small blue sphere.'],
  ['Monolith', 'A tall ivory slab stands behind a charcoal sphere, with a lavender drum beside it and a small blue cube at its foot.'],
  ['Promenade', 'A long lavender stair climbs to a charcoal pier crowned by an ivory arch, with a blue sphere at the foot of the stair.'],
  ['Interval', 'A short ivory and lavender pier holding a charcoal sphere and a tall charcoal pier under a lavender arch, with a blue sphere between them.'],
  ['Lantern', 'An ivory arch holds a blue sphere in its doorway and carries a charcoal slab, a smaller lavender arch and a small blue sphere at the top.'],
]

export interface Study {
  name: string
  alt: string
  src: string
}

export const studies = studyList.map(([name, alt], i) => ({ name, alt, src: `/home/study-${i + 1}.webp` })) as [Study, ...Study[]]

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
