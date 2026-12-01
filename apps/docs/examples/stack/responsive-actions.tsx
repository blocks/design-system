import { Box, Stack } from '@blocks/design-system'

export default function ResponsiveActions() {
  return (
    <Stack direction={{ base: 'column', md: 'row' }} gap={{ base: 'sm', md: 'md' }} align={{ base: 'stretch', md: 'center' }}>
      <Box as="button" type="button" paddingX="md" paddingY="xs" border="accent">
        Approve changes
      </Box>
      <Box as="button" type="button" paddingX="md" paddingY="xs" border="default">
        Request changes
      </Box>
    </Stack>
  )
}
