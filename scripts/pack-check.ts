/**
 * Packs @blocks/design-system once and proves the same tarball works outside
 * the workspace: each fixture under fixtures/ (a Next App Router app and a
 * browser app bundled by Bun) is copied to a fresh temp directory
 * (no workspace links, aliases or the repo's node_modules), installs the
 * tarball, typechecks, builds for production and is driven by Playwright.
 *
 *   bun run pack:check            pack, install, build, browse
 *   bun run pack:check --keep     leave the temp directories for inspection
 *   bun run pack                  pack and record only (no consumers)
 *
 * Writes .pack/blocks-design-system-<version>.tgz and .pack/pack.json with the
 * tarball's SHA-256 and the Git revision it was packed from.
 */
import { $ } from "bun";
import { gzipSync } from "node:zlib";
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
// The package footprint, measured from the built files with gzip at its default level.
const gzipped = (paths: string[]) =>
  paths.reduce((total, path) => total + gzipSync(readFileSync(join(packageDir, path))).length, 0);
const distJs = files.filter((file) => file.endsWith(".js")).map((file) => file.replace(/^package\//, ""));
const footprint = {
  tarballBytes: readFileSync(tarball).length,
  fileCount: files.length,
  dependencies: manifest.dependencies,
  peerDependencies: manifest.peerDependencies,
  stylesCssGzip: gzipped(["dist/styles.css"]),
  tokensCssGzip: gzipped(["dist/tokens.css"]),
  allJsGzip: gzipped(distJs),
  routes: {} as Record<string, { js: number; css: number }>,
};
const record = { name: manifest.name, version: manifest.version, tarball: tarballName, sha256, gitSha, dirty, files, footprint };
writeFileSync(join(outDir, "pack.json"), `${JSON.stringify(record, null, 2)}\n`);
console.log(`Packed ${tarballName}\n  sha256 ${sha256}\n  from ${gitSha}${dirty ? " (uncommitted changes)" : ""}`);

if (process.argv.includes("--pack-only")) process.exit(0);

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
    const browsers = (process.env.PW_BROWSERS ?? "chromium,firefox,webkit").split(",");
    const projects = browsers
      .map((browser) => (browser === "chromium" ? fixture.name : `${fixture.name}-${browser}`))
      .flatMap((project) => ["--project", project]);
    await $`bunx playwright test --config playwright.packed.config.ts ${projects}`
      .cwd(join(repo, "apps/docs"))
      .env({
        ...process.env,
        FIXTURE_DIR: dir,
        FIXTURE_PORT: String(fixture.port),
        FOOTPRINT_OUT: join(outDir, `routes-${fixture.name}.json`),
      });
  }
} finally {
  if (process.argv.includes("--keep")) console.log(`Kept fixtures in ${root}`);
  else rmSync(root, { recursive: true, force: true });
}
const routesFile = join(outDir, "routes-next-consumer.json");
if (existsSync(routesFile)) footprint.routes = JSON.parse(readFileSync(routesFile, "utf8"));
writeFileSync(join(outDir, "pack.json"), `${JSON.stringify(record, null, 2)}\n`);
const kb = (bytes: number) => `${(bytes / 1024).toFixed(1)} kB`;
console.log(`\nFootprint: tarball ${kb(footprint.tarballBytes)} (${footprint.fileCount} files); gzip styles.css ${kb(footprint.stylesCssGzip)}, tokens.css ${kb(footprint.tokensCssGzip)}, all JS ${kb(footprint.allJsGzip)}`);
for (const [route, size] of Object.entries(footprint.routes)) {
  console.log(`  Next route ${route}: JS ${kb(size.js)}, CSS ${kb(size.css)} transferred (compressed)`);
}
console.log(`\nPacked consumers passed with ${tarballName} (sha256 ${sha256})`);
