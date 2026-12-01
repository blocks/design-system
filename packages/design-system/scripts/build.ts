/**
 * Builds the package into dist/: one ESM module per source module, so the
 * root index stays a neutral re-export and each "use client" module keeps its
 * directive. Declarations come from tsc.
 */
import { $ } from "bun";
import { copyFileSync, mkdirSync, rmSync } from "node:fs";
import { fileURLToPath } from "node:url";
import esbuild from "esbuild";

const root = fileURLToPath(new URL("..", import.meta.url));
process.chdir(root);

await $`bun scripts/generate-tokens.ts`;
rmSync("dist", { recursive: true, force: true });
mkdirSync("dist", { recursive: true });

const entryPoints = [...new Bun.Glob("src/**/*.{ts,tsx}").scanSync()].filter((file) => !file.endsWith(".d.ts"));
await esbuild.build({
  entryPoints,
  outbase: "src",
  outdir: "dist",
  bundle: false,
  format: "esm",
  platform: "neutral",
  target: "es2022",
  jsx: "automatic",
  logLevel: "warning",
});

copyFileSync("src/generated/tokens.css", "dist/tokens.css");
await $`tsc -p tsconfig.build.json`;
console.log("Built dist/");
