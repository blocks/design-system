import { Box } from '@blocks/design-system'

const steps = ['Fetch diff', 'Review', 'Comment']

export default function Direction() {
  return (
    <Box display="flex" flexDirection="column" gap="lg">
      <Box as="ol" display="flex" flexDirection="row" gap="sm" margin="none" padding="none" aria-label="Steps in a row">
        {steps.map((step) => (
          <Box as="li" key={step} padding="sm" border="default" dangerouslySetStyle={{ listStyle: 'none' }}>
            {step}
          </Box>
        ))}
      </Box>
      <Box as="ol" display="flex" flexDirection="column" gap="sm" margin="none" padding="none" aria-label="Steps in a column">
        {steps.map((step) => (
          <Box as="li" key={step} padding="sm" border="default" dangerouslySetStyle={{ listStyle: 'none' }}>
            {step}
          </Box>
        ))}
      </Box>
    </Box>
  )
}
