import { Body, Button, Card, Heading, Stack } from '@blocks/design-system'

export default function ArticleCard() {
  return (
    <Card as="article" aria-labelledby="storm-title" maxWidth="sm">
      <Stack gap="sm">
        <Heading as="h3" id="storm-title" fontSize="lg">
          Storm cycle ending
        </Heading>
        <Body margin="none">Snowfall tapers by Thursday; winds stay strong on exposed ridges.</Body>
        <Stack direction="row" gap="sm" align="center">
          <Button as="a" href="#storm-forecast" size="sm" variant="primary">
            Read forecast
          </Button>
        </Stack>
      </Stack>
    </Card>
  )
}
