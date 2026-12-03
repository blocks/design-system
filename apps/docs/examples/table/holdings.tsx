import {
  Link,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableHeader,
  TableRow,
} from '@blocks/design-system'

const holdings = [
  { symbol: 'VTI', name: 'Vanguard Total Stock Market ETF', shares: 120, price: '$291.40', value: '$34,968.00', change: '+0.8%' },
  { symbol: 'VXUS', name: 'Vanguard Total International Stock ETF', shares: 210, price: '$66.12', value: '$13,885.20', change: '-0.3%' },
  { symbol: 'BND', name: 'Vanguard Total Bond Market ETF', shares: 95, price: '$73.05', value: '$6,939.75', change: '+0.1%' },
]

export default function Holdings() {
  return (
    <TableContainer tabIndex={0} role="region" aria-labelledby="holdings-caption">
      <Table>
        <caption id="holdings-caption">Holdings on December 1, 2026</caption>
        <TableHeader>
          <TableRow>
            <TableHead scope="col">Symbol</TableHead>
            <TableHead scope="col">Name</TableHead>
            <TableHead scope="col" textAlign="right">Shares</TableHead>
            <TableHead scope="col" textAlign="right">Price</TableHead>
            <TableHead scope="col" textAlign="right">Value</TableHead>
            <TableHead scope="col" textAlign="right">Today</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {holdings.map((holding) => (
            <TableRow key={holding.symbol}>
              <TableHead scope="row">
                <Link href={`#equity-${holding.symbol.toLowerCase()}`} fontSize="sm">{holding.symbol}</Link>
              </TableHead>
              <TableCell>{holding.name}</TableCell>
              <TableCell textAlign="right">{holding.shares}</TableCell>
              <TableCell textAlign="right">{holding.price}</TableCell>
              <TableCell textAlign="right">{holding.value}</TableCell>
              <TableCell textAlign="right">{holding.change}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </TableContainer>
  )
}
