// Resolves every typed entry point through the installed package's exports.
import type * as Root from '@blocks/design-system'
import { cssVarName, geistFontFaces, renderTokensCss, type TokenCssOptions, tokens } from '@blocks/design-system/tokens'

export type RootExports = typeof Root
export const options: TokenCssOptions = { selector: '.editor', fontFaces: geistFontFaces, assetBaseUrl: './fonts/' }
export const css: string = renderTokensCss(options)
export const space: 8 = tokens.space.md
export const name: string = cssVarName('space', 'md')
