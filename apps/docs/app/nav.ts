export interface NavItem {
  title: string
  href: string
}

/** A collapsible group of pages inside a section. */
export interface NavGroup {
  title: string
  items: NavItem[]
}

export interface NavSection {
  title: string
  items?: NavItem[]
  groups?: NavGroup[]
}

/**
 * Every docs page, in reading order. The sidebar (NavList), the
 * previous/next links and the reference check read this; a journey opens
 * every entry.
 */
export const nav: NavSection[] = [
  {
    title: 'Getting started',
    items: [
      { title: 'Installation', href: '/getting-started/installation' },
      { title: 'Writing docs pages', href: '/getting-started/writing-docs' },
      { title: 'Contributing and releases', href: '/getting-started/releases' },
    ],
  },
  {
    title: 'Agents',
    items: [
      { title: 'Using the docs from an agent', href: '/agents' },
      { title: 'Markdown and llms.txt', href: '/agents/markdown' },
      { title: 'MCP server', href: '/agents/mcp' },
    ],
  },
  {
    title: 'Foundations',
    items: [
      { title: 'Tokens', href: '/foundations/tokens' },
      { title: 'Themes', href: '/foundations/themes' },
      { title: 'Typography and fonts', href: '/foundations/typography-and-fonts' },
      { title: 'Responsive layout', href: '/foundations/responsive-layout' },
      { title: 'Reset', href: '/foundations/reset' },
      { title: 'Composition', href: '/foundations/composition' },
      { title: 'Style helpers', href: '/foundations/style-helpers' },
    ],
  },
  {
    title: 'Components',
    groups: [
      {
        title: 'Layout',
        items: [
          { title: 'Box', href: '/components/box' },
          { title: 'Stack', href: '/components/stack' },
          { title: 'Grid', href: '/components/grid' },
          { title: 'Container', href: '/components/container' },
          { title: 'Measure', href: '/components/measure' },
          { title: 'Separator', href: '/components/separator' },
        ],
      },
      {
        title: 'Content',
        items: [
          { title: 'Typography', href: '/components/typography' },
          { title: 'Prose, Code and Pre', href: '/components/prose' },
          { title: 'Link', href: '/components/link' },
          { title: 'Media', href: '/components/media' },
          { title: 'Card', href: '/components/card' },
          { title: 'Badge and Spinner', href: '/components/status' },
          { title: 'Table', href: '/components/table' },
        ],
      },
      {
        title: 'Forms',
        items: [
          { title: 'Button', href: '/components/button' },
          { title: 'Label, Input and Textarea', href: '/components/inputs' },
          { title: 'Field', href: '/components/field' },
          { title: 'Checkbox', href: '/components/checkbox' },
          { title: 'RadioGroup and Radio', href: '/components/radio' },
          { title: 'Switch', href: '/components/switch' },
          { title: 'Select', href: '/components/select' },
        ],
      },
      {
        title: 'Overlays',
        items: [
          { title: 'Modal', href: '/components/modal' },
          { title: 'Popover', href: '/components/popover' },
          { title: 'Tooltip', href: '/components/tooltip' },
          { title: 'Menu', href: '/components/menu' },
          { title: 'Toast and Toaster', href: '/components/toast' },
        ],
      },
      {
        title: 'Navigation',
        items: [
          { title: 'Tabs', href: '/components/tabs' },
          { title: 'Breadcrumb and Sidebar', href: '/components/breadcrumb-and-sidebar' },
          { title: 'NavList', href: '/components/nav-list' },
          { title: 'AppLayout and SidebarToggle', href: '/components/app-layout' },
        ],
      },
    ],
  },
  {
    title: 'Recipes',
    groups: [
      {
        title: 'Forms and settings',
        items: [
          { title: 'Board item edit', href: '/recipes/board-item-edit' },
          { title: 'Property inspector', href: '/recipes/property-inspector' },
          { title: 'Sign in', href: '/recipes/sign-in' },
          { title: 'Sign up', href: '/recipes/sign-up' },
          { title: 'Profile settings', href: '/recipes/profile-settings' },
          { title: 'Notification preferences', href: '/recipes/notification-preferences' },
          { title: 'Contact form', href: '/recipes/contact-form' },
          { title: 'Setup wizard', href: '/recipes/setup-wizard' },
          { title: 'Cookie consent', href: '/recipes/cookie-consent' },
          { title: 'API keys', href: '/recipes/api-keys' },
          { title: 'Hotel booking', href: '/recipes/hotel-booking' },
          { title: 'File upload', href: '/recipes/file-upload' },
        ],
      },
      {
        title: 'Data and dashboards',
        items: [
          { title: 'Station summary', href: '/recipes/station-summary' },
          { title: 'Metrics dashboard', href: '/recipes/metrics-dashboard' },
          { title: 'Orders table', href: '/recipes/orders-table' },
          { title: 'Activity feed', href: '/recipes/activity-feed' },
          { title: 'Status page', href: '/recipes/status-page' },
          { title: 'Usage and billing', href: '/recipes/usage-billing' },
          { title: 'Team members', href: '/recipes/team-members' },
          { title: 'Month calendar', href: '/recipes/month-calendar' },
          { title: 'Kanban board', href: '/recipes/kanban-board' },
          { title: 'Search results', href: '/recipes/search-results' },
          { title: 'Deploy pipeline', href: '/recipes/deploy-pipeline' },
        ],
      },
      {
        title: 'Commerce',
        items: [
          { title: 'Pricing plans', href: '/recipes/pricing-plans' },
          { title: 'Product page', href: '/recipes/product-page' },
          { title: 'Shopping cart', href: '/recipes/shopping-cart' },
          { title: 'Checkout', href: '/recipes/checkout' },
          { title: 'Invoice', href: '/recipes/invoice' },
          { title: 'Order tracking', href: '/recipes/order-tracking' },
          { title: 'Plan comparison', href: '/recipes/plan-comparison' },
          { title: 'Product reviews', href: '/recipes/product-reviews' },
        ],
      },
      {
        title: 'Communication',
        items: [
          { title: 'Comment thread', href: '/recipes/comment-thread' },
          { title: 'Chat conversation', href: '/recipes/chat-conversation' },
          { title: 'Email inbox', href: '/recipes/email-inbox' },
          { title: 'Command palette', href: '/recipes/command-palette' },
          { title: 'Team poll', href: '/recipes/team-poll' },
          { title: 'Notification center', href: '/recipes/notification-center' },
        ],
      },
      {
        title: 'Content and app shells',
        items: [
          { title: 'Empty states', href: '/recipes/empty-states' },
          { title: 'Not found', href: '/recipes/not-found' },
          { title: 'FAQ', href: '/recipes/faq' },
          { title: 'Article index', href: '/recipes/article-index' },
          { title: 'Changelog', href: '/recipes/changelog' },
          { title: 'Site footer', href: '/recipes/site-footer' },
          { title: 'Onboarding checklist', href: '/recipes/onboarding-checklist' },
          { title: 'Settings shell', href: '/recipes/settings-shell' },
        ],
      },
      {
        title: 'Playful',
        items: [
          { title: 'Recipe card', href: '/recipes/recipe-card' },
          { title: 'Nutrition label', href: '/recipes/nutrition-label' },
          { title: 'Boarding pass', href: '/recipes/boarding-pass' },
          { title: 'Weather week', href: '/recipes/weather-week' },
          { title: 'Habit heatmap', href: '/recipes/habit-heatmap' },
          { title: 'Seat picker', href: '/recipes/seat-picker' },
          { title: 'Departures board', href: '/recipes/departures-board' },
          { title: 'Now playing', href: '/recipes/now-playing' },
        ],
      },
    ],
  },
]

export const pages: NavItem[] = nav.flatMap((section) => [
  ...(section.items ?? []),
  ...(section.groups ?? []).flatMap((group) => group.items),
])
