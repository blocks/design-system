import { Badge, Button, Heading, Stack } from '@blocks/design-system'
import release from '@blocks/design-system/package.json'
import { BookOpen, Bot, CodeXml, Terminal } from 'lucide-react'
import type { Metadata } from 'next'
import Link from 'next/link'
import type { ComponentType, CSSProperties } from 'react'
import { preload } from 'react-dom'
import { AppearanceSpecimen } from '../../components/home/appearance-specimen'
import {
  exampleFile,
  exampleSource,
  installCommands,
  links,
  quickStartIntro,
  references,
  studies,
  tagline,
} from '../../components/home/content'
import { CopyButton } from '../../components/home/copy-button'
import { InstallCommand } from '../../components/home/install-command'
import { Study } from '../../components/home/study'
import { repositoryUrl } from '../../site'

export const metadata: Metadata = {
  alternates: { canonical: '/', types: { 'text/markdown': '/index.md' } },
}

function Logo() {
  return (
    <span className="logo-art" aria-hidden="true">
      {[0, 1, 2].map((cube) => (
        <i key={cube} className={`cube cube-${cube}`}>
          <b />
          <em />
          <u />
        </i>
      ))}
    </span>
  )
}

function GithubIcon() {
  return (
    <svg aria-hidden="true" width="18" height="18" viewBox="0 0 16 16" fill="currentColor">
      <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82A7.64 7.64 0 0 1 8 3.86c.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0 0 16 8c0-4.42-3.58-8-8-8Z" />
    </svg>
  )
}

function Brand() {
  return (
    <Link href="/" className="brand" aria-label="Blocks Design System home">
      <Logo />
      <span>Blocks</span>
    </Link>
  )
}

function ColorSample() {
  const shades = [12, 9, 8, 6, 4]
  const tilts = [-32, -17, -2, 13, 28]
  const offsets = [-56, -28, 0, 28, 56]
  return (
    <div className="sample color-sample" role="img" aria-label="A fan of swatches from the indigo token scale">
      <div className="swatches">
        {shades.map((step, i) => (
          <div
            className="swatch"
            key={step}
            style={
              {
                '--swatch': `var(--ds-indigo-${step})`,
                '--tilt': `${tilts[i]}deg`,
                '--offset': `${offsets[i]}px`,
              } as CSSProperties
            }
          >
            <div />
            <span>IND–{String(step).padStart(2, '0')}</span>
          </div>
        ))}
      </div>
    </div>
  )
}

function TypeSample() {
  return (
    <div className="sample type-sample" role="img" aria-label="Geist letterforms on cap height, x-height, and baseline guides">
      <div className="type-line cap" />
      <div className="type-line xheight" />
      <div className="type-line baseline" />
      <strong>Aa</strong>
      <span className="font-caption">
        Geist
        <br />
        Medium
      </span>
    </div>
  )
}

const samples: Record<(typeof references)[number]['id'], ComponentType> = {
  color: ColorSample,
  type: TypeSample,
  components: AppearanceSpecimen,
}

const keywords = /^(import|from|export|function|return)$/
const names = /^(Actions|Stack|Button)$/

/** The example, tokenized for color only: every character is the copied source. */
function Highlight({ code }: { code: string }) {
  const fragments = code.split(/('.*?'|".*?"|\b(?:import|from|export|function|return)\b|\b(?:Actions|Stack|Button)\b)/g)
  return (
    <code id="example-source">
      {fragments.map((part, i) => {
        const kind = /^['"]/.test(part) ? 'string' : keywords.test(part) ? 'keyword' : names.test(part) ? 'name' : undefined
        // biome-ignore lint/suspicious/noArrayIndexKey: a fixed, static split of the source
        return kind ? <span key={i} className={kind}>{part}</span> : part
      })}
    </code>
  )
}

export default function Home() {
  preload(studies[0].src, { as: 'image', fetchPriority: 'high' })
  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <header className="home-header">
        <div className="frame nav">
          <div className="identity">
            <Brand />
            <span className="brand-divider" />
            <span className="brand-descriptor">Design System</span>
          </div>
          <nav aria-label="Main navigation">
            <a href="#reference">System index</a>
            <Link href={links.installation}>Docs</Link>
            <span className="nav-divider" />
            <a href={repositoryUrl} className="github" aria-label="GitHub repository">
              <GithubIcon />
              <span>GitHub</span>
            </a>
          </nav>
        </div>
      </header>
      <main id="main" className="frame" tabIndex={-1}>
        <section className="hero" aria-labelledby="hero-title">
          <div className="hero-copy">
            <div className="eyebrow">
              <span className="eyebrow-line" />
              React design system
            </div>
            <Heading as="h1" id="hero-title" dangerouslySetClassName="hero-title">
              Build with
              <br />
              <span>Blocks.</span>
            </Heading>
            <p className="intro">{tagline}</p>
            <Stack direction="row" align="center" gap="lg" wrap="wrap" dangerouslySetClassName="hero-actions">
              <Button as="a" href="#start" size="lg" variant="primary" dangerouslySetClassName="get-started">
                <BookOpen size={17} aria-hidden />
                Get started
              </Button>
              <CopyButton className="hero-install" value={installCommands.Bun} label="Copy bun install command" selects="hero-install">
                <Terminal size={16} aria-hidden />
                <code id="hero-install">{installCommands.Bun}</code>
              </CopyButton>
            </Stack>
          </div>
          <Study />
        </section>

        <section id="reference" className="reference" aria-labelledby="reference-title">
          <div className="section-head">
            <Heading as="h2" id="reference-title" dangerouslySetClassName="section-title">
              System index
            </Heading>
            <Link className="plain-link" href={links.installation}>
              <BookOpen size={16} aria-hidden />
              Documentation
            </Link>
          </div>
          <div className="cards">
            {references.map(({ id, title, description, href }) => {
              const Sample = samples[id]
              return (
                <article className="reference-card" key={id}>
                  <Sample />
                  <Link className="card-body" href={href}>
                    <div className="card-title">
                      <h3>{title}</h3>
                      <BookOpen size={16} aria-hidden />
                    </div>
                    <p>{description}</p>
                  </Link>
                </article>
              )
            })}
          </div>
        </section>

        <section className="quickstart" id="start" aria-labelledby="start-title">
          <div className="start-copy">
            <Heading as="h2" id="start-title" dangerouslySetClassName="section-title">
              Get started
            </Heading>
            <p>{quickStartIntro}</p>
            <InstallCommand />
            <div className="start-links">
              <Link className="plain-link" href={links.installation}>
                <BookOpen size={16} aria-hidden />
                Installation guide
              </Link>
              <Link className="plain-link" href={links.agents}>
                <Bot size={16} aria-hidden />
                Using the docs from an agent
              </Link>
            </div>
          </div>
          <figure className="code-sample" aria-labelledby="example-file">
            <figcaption className="code-title">
              <span id="example-file">
                <CodeXml size={17} aria-hidden />
                {exampleFile}
              </span>
              <CopyButton label="Copy React example" value={exampleSource} selects="example-source" />
            </figcaption>
            {/* biome-ignore lint/a11y/noNoninteractiveTabindex: the example scrolls sideways on a phone, so the keyboard must reach it */}
            <pre tabIndex={0}>
              <Highlight code={exampleSource} />
            </pre>
          </figure>
        </section>
      </main>
      <footer className="home-footer">
        <div className="frame footer-row">
          <div className="footer-brand">
            <Brand />
            <Badge>v{release.version}</Badge>
          </div>
          <a href={repositoryUrl} className="footer-repo">
            <GithubIcon />
            blocks/design-system
          </a>
        </div>
      </footer>
    </>
  )
}
