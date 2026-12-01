import { Box, Stack } from '@blocks/design-system'

export default function Vertical() {
  return (
    <Stack as="ol" gap="sm" margin="none" padding="none" aria-label="Release steps">
      {['Freeze the branch', 'Run verification', 'Pack the tarball'].map((step) => (
        <Box as="li" key={step} padding="sm" border="default" dangerouslySetStyle={{ listStyle: 'none' }}>
          {step}
        </Box>
      ))}
    </Stack>
  )
}
