/**
 * Packs @blocks/design-system once and proves the same tarball works outside
 * the workspace: each fixture under fixtures/ (a Next App Router app and a
 * browser app bundled by Bun) is copied to a fresh temp directory
 * (no workspace links, aliases or the repo's node_modules), installs the
 * tarball, typechecks, builds for production and is driven by Playwright.
 *
 *   bun run pack:check            pack, install, build, browse
 *   bun run pack:check --keep     leave the temp directories for inspection
 *
 * Writes .pack/blocks-design-system-<version>.tgz and .pack/pack.json with the
 * tarball's SHA-256 and the Git revision it was packed from.
 */
import { $ } from "bun";
import { cpSync, existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

const repo = fileURLToPath(new URL("..", import.meta.url));
const packageDir = join(repo, "packages/design-system");
const outDir = join(repo, ".pack");

await $`bunx turbo run build --filter=@blocks/design-system --output-logs=errors-only`.cwd(repo);

rmSync(outDir, { recursive: true, force: true });
mkdirSync(outDir, { recursive: true });
await $`bun pm pack --destination ${outDir} --quiet`.cwd(packageDir);
const manifest = JSON.parse(readFileSync(join(packageDir, "package.json"), "utf8"));
const tarballName = `blocks-design-system-${manifest.version}.tgz`;
const tarball = join(outDir, tarballName);
if (!existsSync(tarball)) throw new Error(`Expected ${tarball}`);

const sha256 = new Bun.CryptoHasher("sha256").update(readFileSync(tarball)).digest("hex");
const gitSha = (await $`git rev-parse HEAD`.cwd(repo).text()).trim();
const dirty = (await $`git status --porcelain`.cwd(repo).text()).trim() !== "";
const files = (await $`tar -tzf ${tarball}`.text()).trim().split("\n").sort();
for (const required of [
  "package/dist/index.js",
  "package/dist/index.d.ts",
  "package/dist/styles.css",
  "package/dist/tokens.css",
  "package/dist/reset.css",
  "package/dist/fonts/geist.css",
  "package/dist/fonts/OFL.txt",
  "package/dist/fonts/Geist-Variable.woff2",
  "package/dist/tokens/index.js",
  "package/dist/tokens/index.d.ts",
  "package/LICENSE",
  "package/NOTICE.md",
]) {
  if (!files.includes(required)) throw new Error(`The tarball is missing ${required}`);
}
const record = { name: manifest.name, version: manifest.version, tarball: tarballName, sha256, gitSha, dirty, files };
writeFileSync(join(outDir, "pack.json"), `${JSON.stringify(record, null, 2)}\n`);
console.log(`Packed ${tarballName}\n  sha256 ${sha256}\n  from ${gitSha}${dirty ? " (uncommitted changes)" : ""}`);

const fixtures = [
  { name: "next-consumer", port: 4320 },
  { name: "bun-consumer", port: 4330 },
];
const root = mkdtempSync(join(tmpdir(), "blocks-ds-consumers-"));
try {
  for (const fixture of fixtures) {
    const dir = join(root, fixture.name);
    cpSync(join(repo, "fixtures", fixture.name), dir, { recursive: true });
    if (!existsSync(join(root, "blocks-design-system.tgz"))) cpSync(tarball, join(root, "blocks-design-system.tgz"));
    console.log(`\n${fixture.name}: installing the tarball in ${dir}`);
    await $`bun install --no-save`.cwd(dir).quiet();
    const installed = JSON.parse(readFileSync(join(dir, "node_modules/@blocks/design-system/package.json"), "utf8"));
    if (installed.version !== manifest.version) throw new Error(`Installed ${installed.version}, packed ${manifest.version}`);
    await $`bun run typecheck`.cwd(dir);
    await $`bun run build`.cwd(dir);
    await $`bunx playwright test --config playwright.packed.config.ts --project ${fixture.name}`
      .cwd(join(repo, "apps/docs"))
      .env({ ...process.env, FIXTURE_DIR: dir, FIXTURE_PORT: String(fixture.port) });
  }
} finally {
  if (process.argv.includes("--keep")) console.log(`Kept fixtures in ${root}`);
  else rmSync(root, { recursive: true, force: true });
}
console.log(`\nPacked consumers passed with ${tarballName} (sha256 ${sha256})`);
