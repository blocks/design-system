import { BodySmall, Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@blocks/design-system'

export default function EmptyState() {
  return (
    <Table>
      <caption>Watchlist</caption>
      <TableHeader>
        <TableRow>
          <TableHead scope="col">Symbol</TableHead>
          <TableHead scope="col">Price</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        <TableRow>
          <TableCell colSpan={2} textAlign="center" paddingY="lg">
            <BodySmall margin="none" color="text-muted">
              No equities on your watchlist yet.
            </BodySmall>
          </TableCell>
        </TableRow>
      </TableBody>
    </Table>
  )
}
