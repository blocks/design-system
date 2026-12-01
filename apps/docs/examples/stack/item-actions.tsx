import { Box, Stack } from '@blocks/design-system'

const actions = ['Edit item', 'Duplicate', 'Move to another board', 'Copy link', 'Archive']

export default function ItemActions() {
  return (
    <Stack as="nav" aria-label="Item actions" direction="row" wrap="wrap" gap="sm">
      {actions.map((action) => (
        <Box as="a" key={action} href={`#${action.toLowerCase().replaceAll(' ', '-')}`} paddingX="md" paddingY="xs" border="default">
          {action}
        </Box>
      ))}
      <Box as="button" type="button" paddingX="md" paddingY="xs" border="danger">
        Delete
      </Box>
    </Stack>
  )
}
