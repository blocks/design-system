export interface NavItem {
  title: string
  href: string
}

export interface NavSection {
  title: string
  items: NavItem[]
}

/**
 * Every docs page, in reading order. The sidebar and the previous/next links
 * read this; the docs journey checks each entry resolves to a page.
 */
export const nav: NavSection[] = [
  {
    title: 'Getting started',
    items: [
      { title: 'Installation', href: '/getting-started/installation' },
      { title: 'Writing docs pages', href: '/getting-started/writing-docs' },
    ],
  },
  {
    title: 'Foundations',
    items: [{ title: 'Themes', href: '/foundations/themes' }],
  },
  {
    title: 'Components',
    items: [
      { title: 'Box', href: '/components/box' },
      { title: 'Stack', href: '/components/stack' },
      { title: 'Grid', href: '/components/grid' },
      { title: 'Measure', href: '/components/measure' },
      { title: 'Typography', href: '/components/typography' },
      { title: 'Prose, Code and Pre', href: '/components/prose' },
      { title: 'Link', href: '/components/link' },
      { title: 'Button', href: '/components/button' },
      { title: 'Card', href: '/components/card' },
      { title: 'Badge and Spinner', href: '/components/status' },
      { title: 'Label, Input and Textarea', href: '/components/inputs' },
      { title: 'Field', href: '/components/field' },
      { title: 'Checkbox', href: '/components/checkbox' },
      { title: 'RadioGroup and Radio', href: '/components/radio' },
      { title: 'Switch', href: '/components/switch' },
      { title: 'Select', href: '/components/select' },
      { title: 'Separator', href: '/components/separator' },
      { title: 'Table', href: '/components/table' },
      { title: 'Breadcrumb and Sidebar', href: '/components/breadcrumb-and-sidebar' },
      { title: 'Tabs', href: '/components/tabs' },
    ],
  },
]

export const pages: NavItem[] = nav.flatMap((section) => section.items)
