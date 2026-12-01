import { Box, Measure, Stack } from '@blocks/design-system'

export default function Sizes() {
  return (
    <Stack gap="sm">
      {(['sm', 'md', 'lg'] as const).map((size) => (
        <Measure key={size} size={size} marginX="none">
          <Box padding="xs" border="default" backgroundColor="bg-subtle">
            size="{size}"
          </Box>
        </Measure>
      ))}
    </Stack>
  )
}
