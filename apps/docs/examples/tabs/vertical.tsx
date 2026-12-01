import { Tabs, TabsList, TabsPanel, TabsTab } from '@blocks/design-system'

export default function Vertical() {
  return (
    <Tabs defaultValue="general" orientation="vertical">
      <TabsList aria-label="Settings sections">
        <TabsTab value="general">General</TabsTab>
        <TabsTab value="members">Members</TabsTab>
        <TabsTab value="billing">Billing</TabsTab>
      </TabsList>
      <TabsPanel value="general">Board name and description</TabsPanel>
      <TabsPanel value="members">Who can edit this board</TabsPanel>
      <TabsPanel value="billing">Plan and invoices</TabsPanel>
    </Tabs>
  )
}
