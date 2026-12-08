import { Badge, Media, MediaImage, MediaOverlay } from '@blocks/design-system'

const placements = ['top-start', 'top-end', 'center', 'bottom-start', 'bottom-end'] as const

// Each layer sizes to its content and sits at its placement; `fill` (the
// default) covers the frame instead.
export default function OverlayPlacements() {
  return (
    <Media aspectRatio="16 / 9" borderRadius="md">
      <MediaImage src="/examples/north-bound-goods/cabin-season-800.webp" width={800} height={400} alt="" />
      {placements.map((placement) => (
        <MediaOverlay key={placement} placement={placement} padding="md">
          <Badge>{placement}</Badge>
        </MediaOverlay>
      ))}
    </Media>
  )
}
