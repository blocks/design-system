import { Button, Stack, Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@blocks/design-system'
import { Copy, Download } from 'lucide-react'

// A Server Component: named parts. The provider shares the delay, so moving
// between neighbouring actions shows the next tooltip at once.
export default function IconActions() {
  return (
    <TooltipProvider>
      <Stack direction="row" gap="sm">
        <Tooltip>
          <TooltipTrigger render={<Button type="button" variant="ghost" aria-label="Copy readings" />}>
            <Copy aria-hidden size={16} />
          </TooltipTrigger>
          <TooltipContent>Copy the last 24 hours as CSV</TooltipContent>
        </Tooltip>
        <Tooltip>
          <TooltipTrigger render={<Button type="button" variant="ghost" aria-label="Download readings" />}>
            <Download aria-hidden size={16} />
          </TooltipTrigger>
          <TooltipContent>Download the full season</TooltipContent>
        </Tooltip>
      </Stack>
    </TooltipProvider>
  )
}
