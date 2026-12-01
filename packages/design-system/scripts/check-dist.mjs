// Checks the built package from a plain Node or Bun process, importing it by
// name: no bundler, CSS loader or React. Run with `node` and with `bun`.
import assert from "node:assert/strict";
import { readdirSync, readFileSync } from "node:fs";
import { createRequire } from "node:module";
import { join, relative } from "node:path";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL("..", import.meta.url));
const require = createRequire(import.meta.url);
const read = (path) => readFileSync(path, "utf8");
const walk = (dir) =>
  readdirSync(dir, { withFileTypes: true }).flatMap((entry) =>
    entry.isDirectory() ? walk(join(dir, entry.name)) : [join(dir, entry.name)],
  );

// /tokens works without a UI runtime and agrees with tokens.css.
const { tokens, cssVarName, renderTokensCss } = await import("@blocks/design-system/tokens");
assert.equal(tokens.space.md, 8);
assert.equal(cssVarName("space", "md"), "--ds-space-md");
assert.equal(cssVarName("layout", "sidebar-width"), "--ds-sidebar-width");
assert.equal(read(require.resolve("@blocks/design-system/tokens.css")), renderTokensCss());

// Every export target exists.
const manifest = JSON.parse(read(join(root, "package.json")));
for (const [entry, target] of Object.entries(manifest.exports)) {
  if (entry.includes("*")) continue;
  for (const file of typeof target === "string" ? [target] : Object.values(target)) {
    assert.doesNotThrow(() => read(join(root, file)), `${entry} -> ${file} is missing`);
  }
}

// The root stays neutral; each client module keeps its directive first.
const dist = join(root, "dist");
assert.doesNotMatch(read(join(dist, "index.js")), /^\s*["']use client["']/, "dist/index.js must not be a client module");
const sourceDir = join(root, "src");
for (const source of walk(sourceDir).filter((file) => /\.tsx?$/.test(file) && !file.endsWith(".d.ts"))) {
  const isClient = /^\s*["']use client["'];?/.test(read(source));
  const emitted = join(dist, relative(sourceDir, source).replace(/\.tsx?$/, ".js"));
  assert.equal(/^\s*["']use client["'];?/.test(read(emitted)), isClient, `${relative(root, emitted)} directive`);
}

// Every class (or keyframes name) a JS module can emit is defined in styles.css.
const styles = read(join(dist, "styles.css"));
for (const map of walk(dist).filter((file) => file.endsWith(".module.css.js"))) {
  const { default: classes } = await import(map);
  for (const name of new Set(Object.values(classes).flatMap((value) => value.split(" ")))) {
    // CSS Modules also export scoped @keyframes names.
    const selector = `.${name.replaceAll(":", "\\:")}`;
    const defined = styles.includes(selector) || styles.includes(`@keyframes ${name}`);
    assert.ok(defined, `${relative(root, map)}: ${name} is not in styles.css`);
  }
}

// The root entry imports cleanly in plain JS when it has no React components.
await import("@blocks/design-system").catch((error) => {
  if (!/react/.test(String(error))) throw error;
});

const runtime = typeof Bun === "undefined" ? `node ${process.version}` : `bun ${Bun.version}`;
console.log(`${runtime}: exports resolve, boundaries hold, CSS classes match`);
