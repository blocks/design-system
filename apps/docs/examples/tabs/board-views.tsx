// A Server Component: the named parts cross into the client on their own.
import { Tabs, TabsList, TabsPanel, TabsTab } from '@blocks/design-system'

export default function BoardViews() {
  return (
    <Tabs defaultValue="list">
      {/* Board activates a view as soon as an arrow key reaches it. */}
      <TabsList aria-label="Board views" activateOnFocus>
        <TabsTab value="list">List</TabsTab>
        <TabsTab value="board">Board</TabsTab>
        <TabsTab value="calendar">Calendar</TabsTab>
      </TabsList>
      <TabsPanel value="list">Twelve open items, newest first.</TabsPanel>
      <TabsPanel value="board">Columns for To do, Doing and Done.</TabsPanel>
      <TabsPanel value="calendar">Items placed on their due dates.</TabsPanel>
    </Tabs>
  )
}
