import { Box, Measure } from '@blocks/design-system'

export default function FieldNotes() {
  return (
    <Measure as="article" size="md" aria-labelledby="field-notes-title">
      <Box as="h3" id="field-notes-title" marginTop="none">
        Reading a snow course
      </Box>
      <p>
        A snow course is a line of marked points where observers measure depth and water content by hand. The same
        points are sampled near the first of each month, so a season’s readings can be compared with decades of earlier
        ones without worrying that the observer chose easier ground.
      </p>
      <p>
        Automated stations report every hour, which makes them better for storms and melt, but a single sensor can be
        fooled by drifting. When the two disagree, the manual course is usually the better guide to how much water the
        basin holds, and the station is the better guide to when it changed.
      </p>
      <a href="#next-reading">Next: comparing seasons</a>
    </Measure>
  )
}
