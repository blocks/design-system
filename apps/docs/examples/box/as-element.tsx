import { Box } from '@blocks/design-system'

export default function AsElement() {
  return (
    <Box as="nav" display="flex" gap="md" aria-label="Station sections">
      <Box as="a" href="#conditions" paddingX="md" color="accent-text">
        Conditions
      </Box>
      <Box as="a" href="#history" paddingX="md" color="accent-text">
        History
      </Box>
    </Box>
  )
}
