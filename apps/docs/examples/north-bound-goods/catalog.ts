// North Bound Goods' catalog, as the storefront would load it. The examples
// own this data; the design system only lays it out.

const images = '/examples/north-bound-goods'

/** A WebP rendered at 480 and 960 pixels wide (apps/docs/art/north-bound-goods.py). */
export function productImage(name: string) {
  return {
    src: `${images}/${name}-480.webp`,
    srcSet: `${images}/${name}-480.webp 480w, ${images}/${name}-960.webp 960w`,
    width: 960,
    height: 1028,
  }
}

export const winterSlide = {
  label: 'The winter edit',
  image: {
    src: `${images}/cabin-season-1600.webp`,
    srcSet: [800, 1600, 2400].map((width) => `${images}/cabin-season-${width}.webp ${width}w`).join(', '),
    width: 2400,
    height: 1200,
    alt: 'A log cabin with lit windows in a snowy clearing, ringed by pines at dusk',
    // The lit cabin, which stays in view however narrow the crop.
    focalPoint: '70% 77%',
  },
}

export interface Product {
  slug: string
  name: string
  maker: string
  price: string
  image: ReturnType<typeof productImage> & { alt: string }
}

export const products: Product[] = [
  {
    slug: 'cat-leather-bookmark',
    name: 'Cat Leather Bookmark',
    maker: 'Ark Colour Design',
    price: '$14',
    image: { ...productImage('cat-bookmark'), alt: 'A cognac leather bookmark topped with a cat’s head, its eyes cut out and its edge saddle-stitched' },
  },
  {
    slug: 'speckled-enamel-mug',
    name: 'Speckled Enamel Mug',
    maker: 'Fieldhouse Enamel',
    price: '$28',
    image: { ...productImage('enamel-mug'), alt: 'A white speckled enamel mug with a navy rim' },
  },
  {
    slug: 'beeswax-pillar-candle',
    name: 'Beeswax Pillar Candle',
    maker: 'Hollow Pine Apiary',
    price: '$22',
    image: { ...productImage('beeswax-candle'), alt: 'A lit honey-colored beeswax pillar candle' },
  },
  {
    slug: 'waxed-canvas-pouch',
    name: 'Waxed Canvas Pouch',
    maker: 'Tern & Tide',
    price: '$36',
    image: { ...productImage('canvas-pouch'), alt: 'An olive waxed canvas pouch with a leather snap tab' },
  },
]
