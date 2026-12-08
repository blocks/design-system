// The package stylesheet comes first, as in an app's root layout, so the
// example's CSS Modules follow it in the cascade.
import '@blocks/design-system/styles.css'
import type { Metadata } from 'next'
import Storefront from '../../../../examples/north-bound-goods/storefront'

export const metadata: Metadata = { title: 'North Bound Goods' }

/**
 * The North Bound Goods storefront example at the full width of the window,
 * where its 1600px Container cap and edge-to-edge photograph can be seen.
 */
export default function NorthBoundGoods() {
  return (
    <main>
      <Storefront />
    </main>
  )
}
