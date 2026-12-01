import { Box, Stack } from '@blocks/design-system'

export default function Spread() {
  return (
    <Stack as="header" direction="row" justify="space-between" align="center" padding="md" border="default">
      <Box as="h3" margin="none">
        Launch checklist
      </Box>
      <Box as="a" href="#checklist-settings">
        Settings
      </Box>
    </Stack>
  )
}
