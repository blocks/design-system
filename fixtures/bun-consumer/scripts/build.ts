// Builds the fixture with Bun's bundler. The editor's stylesheet is rendered
// at build time from @blocks/design-system/tokens: every token scoped to
// .mdx-editor, Geist under private family names, fonts copied beside it.
import { cpSync, mkdirSync, rmSync, writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { geistFontFaces, geistFonts, renderTokensCss } from '@blocks/design-system/tokens'

const root = join(import.meta.dir, '..')
const fontsDir = dirname(Bun.resolveSync('@blocks/design-system/fonts/geist.css', root))

const editorCss = renderTokensCss({
  selector: '.mdx-editor',
  banner: '/* Editor tokens from @blocks/design-system/tokens. Geist: SIL OFL 1.1. */',
  fontFaces: geistFontFaces,
  fontFamilyNames: {
    Geist: 'Editor Geist',
    'Geist Mono': 'Editor Geist Mono',
    'Geist Fallback': 'Editor Geist Fallback',
    'Geist Mono Fallback': 'Editor Geist Mono Fallback',
  },
  fonts: geistFonts,
  assetBaseUrl: './fonts/',
})
const editorRules = `
.mdx-editor {
  padding: var(--ds-space-lg);
  font-family: var(--ds-font-body);
  color: var(--ds-color-text);
  background-color: var(--ds-color-bg);
  border-radius: var(--ds-border-radius-md);
}

.mdx-editor code {
  font-family: var(--ds-font-monospace);
}
`
writeFileSync(join(root, 'src/editor.css'), editorCss + editorRules)
mkdirSync(join(root, 'src/fonts'), { recursive: true })
for (const file of ['Geist-Variable.woff2', 'GeistMono-Variable.woff2', 'OFL.txt']) {
  cpSync(join(fontsDir, file), join(root, 'src/fonts', file))
}

rmSync(join(root, 'dist'), { recursive: true, force: true })
const result = await Bun.build({
  entrypoints: [join(root, 'src/index.html'), join(root, 'src/editor.html')],
  outdir: join(root, 'dist'),
  minify: true,
})
if (!result.success) {
  for (const log of result.logs) console.error(log)
  process.exit(1)
}
console.log(`Built ${result.outputs.length} files into dist/`)
