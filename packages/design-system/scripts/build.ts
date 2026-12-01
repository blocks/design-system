/**
 * Builds the package into dist/.
 *
 * - One ESM module per source module (no bundling), so `index.js` stays a
 *   neutral re-export and every "use client" module keeps its directive and
 *   its identity: client compound parts share one context instance.
 * - Each CSS Module compiles with lightningcss into `x.module.css.js`, a
 *   complete class map, and imports are rewritten to it. The same compile
 *   feeds `styles.css`, so the class names in JS and CSS always match.
 * - `styles.css` is tokens.css followed by every CSS Module, with the
 *   `@media (--ds-*)` custom media expanded.
 *
 * Adapted from johno/june@d22e27b3 packages/design-system/build.mjs, which
 * bundled two entry points with esbuild-css-modules-plugin.
 */
import { $ } from "bun";
import { copyFileSync, cpSync, mkdirSync, readFileSync, rmSync, watch, writeFileSync } from "node:fs";
import { dirname, relative } from "node:path";
import { fileURLToPath } from "node:url";
import esbuild from "esbuild";
import { transform } from "lightningcss";

const root = fileURLToPath(new URL("..", import.meta.url));
process.chdir(root);

// lightningcss's equivalent of the browsers June targeted.
const targets = { chrome: 112 << 16, firefox: 115 << 16, safari: (16 << 16) | (4 << 8) };

const watching = process.argv.includes("--watch");

async function build() {
  await $`bun scripts/generate-tokens.ts`.quiet();
  // While watching, files are rewritten in place so the docs dev server never
  // sees an empty dist/.
  if (!watching) rmSync("dist", { recursive: true, force: true });
  mkdirSync("dist", { recursive: true });

  // JavaScript: one module per source file.
  const sources = [...new Bun.Glob("src/**/*.{ts,tsx}").scanSync()].filter((file) => !file.endsWith(".d.ts")).sort();
  for (const file of sources) {
    const code = readFileSync(file, "utf8");
    for (const [, specifier] of code.matchAll(/(?:from|import)\s+["']([^"']+\.css)["']/g)) {
      if (!specifier?.endsWith(".module.css")) {
        throw new Error(`${file} imports ${specifier}: only CSS Modules can be imported; global CSS belongs in styles.css`);
      }
    }
  }
  await esbuild.build({
    entryPoints: sources,
    outbase: "src",
    outdir: "dist",
    bundle: false,
    format: "esm",
    platform: "neutral",
    target: "es2022",
    jsx: "automatic",
    logLevel: "warning",
  });

  // CSS Modules: class maps for JS, rules for styles.css.
  const customMedia = readFileSync("src/generated/media.css", "utf8");
  const modules = [...new Bun.Glob("src/**/*.module.css").scanSync()].sort((a, b) => {
    // Generated utilities first, so a component's own rules follow them.
    const rank = (file: string) => (file.startsWith("src/generated/") ? 0 : 1);
    return rank(a) - rank(b) || a.localeCompare(b);
  });
  const moduleCss: string[] = [];
  for (const file of modules) {
    const name = relative("src", file);
    const { code, exports } = transform({
      filename: name,
      code: Buffer.from(`${customMedia}\n${readFileSync(file, "utf8")}`),
      cssModules: { pattern: "ds-[local]-[hash]", dashedIdents: false },
      drafts: { customMedia: true },
      targets,
    });
    const classes: Record<string, string> = {};
    for (const [local, value] of Object.entries(exports ?? {})) {
      const composed = value.composes.map((item) => {
        if (item.type !== "local") throw new Error(`${file}: only local composes is supported`);
        return item.name;
      });
      classes[local] = [value.name, ...composed].join(" ");
    }
    // June's localsConvention: "camelCase" also exposes `.tab-list` as `tabList`.
    // Generated utilities are looked up by their exact names.
    for (const [local, name] of file.startsWith("src/generated/") ? [] : Object.entries({ ...classes })) {
      const camel = local.replace(/-([a-z0-9])/g, (_, letter: string) => letter.toUpperCase());
      if (!(camel in classes)) classes[camel] = name;
    }
    const css = code.toString();
    if (/@media[^{]*\(--/.test(css)) throw new Error(`${file}: unexpanded custom media`);
    moduleCss.push(`/* ${name} */\n${css}`);
    const out = `dist/${name}.js`;
    mkdirSync(dirname(out), { recursive: true });
    // lightningcss reports exports in hash order; sort them so builds repeat.
    const sorted = Object.fromEntries(Object.entries(classes).sort(([a], [b]) => a.localeCompare(b)));
    writeFileSync(out, `export default ${JSON.stringify(sorted, null, 2)};\n`);
  }

  // Point emitted imports at the class maps.
  for (const file of new Bun.Glob("dist/**/*.js").scanSync()) {
    const code = readFileSync(file, "utf8");
    const rewritten = code.replace(/(["'])(\.{1,2}\/[^"']+\.module\.css)\1/g, "$1$2.js$1");
    if (rewritten !== code) writeFileSync(file, rewritten);
  }

  // Stylesheets and assets.
  const tokensCss = readFileSync("src/generated/tokens.css", "utf8");
  const styles = transform({
    filename: "styles.css",
    code: Buffer.from(`${tokensCss}\n${moduleCss.join("\n")}`),
    minify: true,
    targets,
  });
  writeFileSync("dist/styles.css", styles.code);
  copyFileSync("src/generated/tokens.css", "dist/tokens.css");
  copyFileSync("src/styles/reset.css", "dist/reset.css");
  // geist.css names its font files relative to itself.
  cpSync("src/fonts", "dist/fonts", { recursive: true });
  copyFileSync("src/generated/geist.css", "dist/fonts/geist.css");

  await $`bunx tsc -p tsconfig.build.json`;
  await $`bun scripts/generate-props.ts`.quiet();
  console.log(`Built dist/: ${sources.length} modules, ${modules.length} CSS Modules`);
}

await build();

if (watching) {
  // Rebuild after a burst of source changes; src/generated is our own output.
  let timer: ReturnType<typeof setTimeout> | undefined;
  let running = Promise.resolve();
  watch("src", { recursive: true }, (_, file) => {
    if (!file || file.startsWith("generated")) return;
    clearTimeout(timer);
    timer = setTimeout(() => {
      running = running.then(build).catch((error) => console.error(error));
    }, 150);
  });
  console.log("Watching src/ for changes");
}
