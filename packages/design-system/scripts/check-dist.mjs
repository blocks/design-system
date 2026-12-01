// Imports the built package by name from a plain Node or Bun process: no
// bundler, CSS loader or React. Run with `node` and with `bun`.
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { createRequire } from "node:module";

const { tokens, cssVarName, renderTokensCss } = await import("@blocks/design-system/tokens");
assert.equal(tokens.space.md, 8);
assert.equal(cssVarName("space", "md"), "--ds-space-md");
assert.equal(cssVarName("layout", "sidebar-width"), "--ds-sidebar-width");
assert.match(renderTokensCss(), /--ds-color-focus-ring: var\(--ds-indigo-9\);/);

const require = createRequire(import.meta.url);
const css = readFileSync(require.resolve("@blocks/design-system/tokens.css"), "utf8");
assert.equal(css, renderTokensCss(), "tokens.css matches the /tokens renderer");

const runtime = typeof Bun === "undefined" ? `node ${process.version}` : `bun ${Bun.version}`;
console.log(`${runtime}: /tokens and /tokens.css resolve and agree`);
