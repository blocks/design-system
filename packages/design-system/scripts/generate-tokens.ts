/**
 * Renders src/tokens into src/generated and validates the result. A failed
 * check throws, so the build stops. `--check` instead compares the files on
 * disk with a fresh render and fails when they differ.
 *
 * Adapted from johno/june@d22e27b3 packages/design-system/scripts/
 * generate-tokens.ts; the checks port the intent of its src/tokens/*.test.ts.
 */
import { existsSync, mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { darkCustomProperties, tokenCustomProperties } from "../src/tokens/css.ts";
import { generatedFiles } from "../src/tokens/generated-files.ts";
import { tokens } from "../src/tokens/values.ts";

const srcDir = fileURLToPath(new URL("../src/", import.meta.url));
const generatedDir = `${srcDir}generated/`;

function fail(message: string): never {
  throw new Error(`Token check failed: ${message}`);
}

/** WCAG contrast ratio between two #rrggbb colors. */
function contrast(a: string, b: string): number {
  const luminance = (hex: string) => {
    const [r = 0, g = 0, bl = 0] = [1, 3, 5].map((i) => {
      const c = Number.parseInt(hex.slice(i, i + 2), 16) / 255;
      return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
    });
    return 0.2126 * r + 0.7152 * g + 0.0722 * bl;
  };
  const [light = 0, dark = 0] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (light + 0.05) / (dark + 0.05);
}

function validate(files: Record<string, string>) {
  const properties = tokenCustomProperties();
  const names = properties.map(([name]) => name);
  const defined = new Map(properties);
  if (new Set(names).size !== names.length) fail("custom property names repeat");
  for (const name of names) {
    if (!/^--ds-[a-z0-9]+(-[a-z0-9]+)*$/.test(name)) fail(`${name} is not a kebab-case --ds-* name`);
  }

  // Numbers stay numbers; only space and font sizes are px lengths.
  const expectValue = (name: string, value: string) => {
    if (defined.get(name) !== value) fail(`${name} is ${defined.get(name)}, expected ${value}`);
  };
  expectValue("--ds-space-md", "8px");
  expectValue("--ds-font-size-body", "16px");
  expectValue("--ds-font-weight-bold", "700");
  expectValue("--ds-line-height-body", "1.5");

  for (const [scale, variants] of Object.entries(tokens.colorScales)) {
    for (const [variant, steps] of Object.entries(variants)) {
      if (steps.length !== 12) fail(`${scale}.${variant} has ${steps.length} steps, expected 12`);
    }
  }

  // Every semantic color resolves to a defined scale var in both themes.
  const resolve = (ref: string): string => {
    if (ref.startsWith("#")) return ref;
    const value = defined.get(`--ds-${ref}`);
    if (!value) fail(`semantic color references undefined --ds-${ref}`);
    return value;
  };
  for (const [name, themed] of Object.entries(tokens.colors)) {
    resolve(themed.light);
    resolve(themed.dark);
    if (!defined.has(`--ds-color-${name}`)) fail(`--ds-color-${name} is not rendered`);
  }

  // Dark mode redefines only the semantic tier.
  const semanticNames = Object.keys(tokens.colors).map((name) => `--ds-color-${name}`);
  if (darkCustomProperties().map(([name]) => name).join() !== semanticNames.join()) {
    fail("the dark theme redefines something other than the semantic colors");
  }

  // Focus stays visible: at least 3:1 against every background.
  for (const theme of ["light", "dark"] as const) {
    const ring = resolve(tokens.colors["focus-ring"][theme]);
    for (const background of ["bg", "bg-subtle", "surface"] as const) {
      const ratio = contrast(ring, resolve(tokens.colors[background][theme]));
      if (ratio < 3) fail(`focus-ring on ${background} (${theme}) is ${ratio.toFixed(2)}:1`);
    }
  }

  // Every var(--ds-*) in the generated CSS and in package source is defined.
  const sources = [
    ...Object.entries(files),
    ...[...new Bun.Glob("**/*.{css,ts,tsx}").scanSync(srcDir)]
      .filter((file) => !file.startsWith("tokens/") && !file.startsWith("generated/"))
      .map((file) => [file, readFileSync(`${srcDir}${file}`, "utf8")] as const),
  ];
  const media = new Set(Object.keys(tokens.breakpoints).flatMap((bp) => [`--ds-${bp}`, `--ds-below-${bp}`]));
  // Custom properties a component sets inline from a responsive prop (see
  // responsiveCustomProperties), once per breakpoint. They aren't tokens.
  const runtime = new Set(
    ["--ds-media-aspect-ratio", "--ds-grid-template-columns"].flatMap((name) => [name, ...Object.keys(tokens.breakpoints).map((bp) => `${name}-${bp}`)]),
  );
  for (const [file, code] of sources) {
    for (const [, name] of code.matchAll(/var\(\s*(--ds-[a-z0-9-]+)/g)) {
      if (name && !defined.has(name) && !runtime.has(name)) fail(`${file} references undefined ${name}`);
    }
    for (const [, name] of code.matchAll(/@media[^{]*\((--ds-[a-z0-9-]+)\)/g)) {
      if (name && !media.has(name)) fail(`${file} uses undefined custom media ${name}`);
    }
  }
}

const files = generatedFiles();
// The same sources must render the same bytes.
if (JSON.stringify(generatedFiles()) !== JSON.stringify(files)) fail("rendering is not deterministic");
validate(files);

if (process.argv.includes("--check")) {
  const stale = Object.entries(files).filter(
    ([file, contents]) => !existsSync(`${generatedDir}${file}`) || readFileSync(`${generatedDir}${file}`, "utf8") !== contents,
  );
  const extra = existsSync(generatedDir) ? readdirSync(generatedDir).filter((file) => !(file in files)) : [];
  if (stale.length || extra.length) {
    fail(`src/generated is out of date (${[...stale.map(([file]) => file), ...extra].join(", ")}); run the build`);
  }
  console.log(`src/generated matches the token sources (${Object.keys(files).length} files)`);
} else {
  rmSync(generatedDir, { recursive: true, force: true });
  mkdirSync(generatedDir, { recursive: true });
  for (const [file, contents] of Object.entries(files)) writeFileSync(`${generatedDir}${file}`, contents);
  console.log(`Generated ${Object.keys(files).length} files in src/generated`);
}
