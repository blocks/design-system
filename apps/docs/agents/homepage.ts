import { exampleFile, exampleSource, installCommands, links, quickStartIntro, references, tagline } from '../components/home/content'
import { absoluteUrl, siteTitle } from '../site'
import { agentResources } from './resources'
import { indexSections } from './routes'

/**
 * The homepage as Markdown: a short entry point for an agent handed only the
 * docs' address. It says what the homepage says, from the same content
 * module, then lists the docs by section and the agent interfaces, from the
 * same nav and resource list the indexes use.
 */
export function homepageMarkdown(link: (href: string) => string): string {
  return [
    `# ${siteTitle}`,
    tagline,
    '## Get started',
    quickStartIntro,
    `\`\`\`sh\n${installCommands.Bun}\n\`\`\``,
    `With npm: \`${installCommands.npm}\`.`,
    `\`${exampleFile}\`:`,
    `\`\`\`tsx\n${exampleSource}\n\`\`\``,
    `Read the [installation guide](${link(links.installation)}). Agents: read [Using the docs from an agent](${link(links.agents)}).`,
    '## Elements of the System',
    references.map((reference) => `- [${reference.title}](${link(reference.href)}): ${reference.description}`).join('\n'),
    '## Docs',
    indexSections.map((section) => `- ${section.title}: ${section.items.map((item) => `[${item.title}](${link(item.href)})`).join(', ')}`).join('\n'),
    '## For agents',
    agentResources.map((resource) => `- [${resource.title}](${absoluteUrl(resource.href)}): ${resource.description}`).join('\n'),
  ].join('\n\n')
}
