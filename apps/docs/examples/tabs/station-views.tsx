import { Tabs, TabsList, TabsPanel, TabsTab } from '@blocks/design-system'

export default function StationViews() {
  return (
    <Tabs defaultValue="summary">
      <TabsList aria-label="Station views">
        <TabsTab value="summary">Summary</TabsTab>
        <TabsTab value="history">History</TabsTab>
        <TabsTab value="forecast" disabled>
          Forecast
        </TabsTab>
      </TabsList>
      <TabsPanel value="summary">Current conditions</TabsPanel>
      <TabsPanel value="history">Past observations</TabsPanel>
      <TabsPanel value="forecast">Forecasts return in the fall.</TabsPanel>
    </Tabs>
  )
}
