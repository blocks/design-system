import { Body, Box, Heading, Select, Stack, Tabs } from '@blocks/design-system'
import { useState } from 'react'

const stations = [
  { value: 'mount-hood', label: 'Mount Hood' },
  { value: 'alta', label: 'Alta' },
]

export function App() {
  const [station, setStation] = useState<string | null>('mount-hood')
  return (
    <Box as="main" padding="lg">
      <Stack gap="md">
        <Heading as="h1">Bun consumer</Heading>
        <Select items={stations} value={station} onValueChange={setStation}>
          <Select.Label>Station</Select.Label>
          <Select.Trigger />
          <Select.Content>
            {stations.map((item) => (
              <Select.Item key={item.value} value={item.value}>
                {item.label}
              </Select.Item>
            ))}
          </Select.Content>
        </Select>
        <Tabs defaultValue="summary">
          <Tabs.List aria-label="Station views">
            <Tabs.Tab value="summary">Summary</Tabs.Tab>
            <Tabs.Tab value="history">History</Tabs.Tab>
          </Tabs.List>
          <Tabs.Panel value="summary">Summary for {station}</Tabs.Panel>
          <Tabs.Panel value="history">History for {station}</Tabs.Panel>
        </Tabs>
        <Body margin="none">
          <a href="/editor.html">Open the embedded editor</a>
        </Body>
      </Stack>
    </Box>
  )
}
