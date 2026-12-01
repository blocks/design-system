import { Badge, Stack } from '@blocks/design-system'

const tones = ['neutral', 'accent', 'info', 'success', 'warning', 'danger'] as const

export default function BadgeTones() {
  return (
    <Stack gap="sm">
      <Stack direction="row" gap="sm" wrap="wrap" aria-label="Subtle badges">
        {tones.map((tone) => (
          <Badge key={tone} tone={tone}>
            {tone}
          </Badge>
        ))}
      </Stack>
      <Stack direction="row" gap="sm" wrap="wrap" aria-label="Solid badges">
        {tones.map((tone) => (
          <Badge key={tone} tone={tone} variant="solid">
            {tone}
          </Badge>
        ))}
      </Stack>
    </Stack>
  )
}
