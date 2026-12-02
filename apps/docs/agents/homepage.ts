import { absoluteUrl, siteTitle } from '../site'
import { agentResources } from './resources'
import { indexSections } from './routes'

/**
 * The homepage as Markdown: a short entry point for an agent handed only the
 * docs' address. It says what the homepage says, then lists the docs by
 * section and the agent interfaces, from the same nav and resource list the
 * indexes use.
 */
export function homepageMarkdown(link: (href: string) => string): string {
  return [
    `# ${siteTitle}`,
    'One React component library, a CSS-only token distribution and this reference. Every component is imported from `@blocks/design-system`.',
    `[Install the package](${link('/getting-started/installation')}) to start. Agents: read [Using the docs from an agent](${link('/agents')}).`,
    '## Docs',
    indexSections.map((section) => `- ${section.title}: ${section.items.map((item) => `[${item.title}](${link(item.href)})`).join(', ')}`).join('\n'),
    '## For agents',
    agentResources.map((resource) => `- [${resource.title}](${absoluteUrl(resource.href)}): ${resource.description}`).join('\n'),
  ].join('\n\n')
}
