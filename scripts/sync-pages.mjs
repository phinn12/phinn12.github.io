import { cpSync, existsSync, mkdirSync, readdirSync, rmSync } from "node:fs";
import { join } from "node:path";

const rootDir = process.cwd();
const distDir = join(rootDir, "dist");
const distAppDir = join(distDir, "app");
const filesToCopy = [
  "index.html",
  "nexusroute.html",
  "stokchu.html",
  "ft-transcendence.html",
  "404.html",
  "favicon.svg",
  "robots.txt",
  "site.webmanifest",
  "sitemap.xml",
  ".nojekyll",
];

const dirsToCopy = ["assets"];

for (const name of filesToCopy) {
  const nestedHtml = join(distAppDir, name);
  if (existsSync(nestedHtml)) {
    cpSync(nestedHtml, join(distDir, name));
  }
}

rmSync(distAppDir, { force: true, recursive: true });

for (const name of dirsToCopy) {
  const target = join(rootDir, name);
  rmSync(target, { force: true, recursive: true });
}

for (const name of filesToCopy) {
  const target = join(rootDir, name);
  rmSync(target, { force: true, recursive: true });
}

for (const name of dirsToCopy) {
  const source = join(distDir, name);
  if (!existsSync(source)) {
    continue;
  }

  mkdirSync(join(rootDir, name), { recursive: true });
  cpSync(source, join(rootDir, name), { recursive: true });
}

for (const name of filesToCopy) {
  const source = join(distDir, name);
  if (!existsSync(source)) {
    continue;
  }

  cpSync(source, join(rootDir, name));
}

// Keep the repository root free of stale hashed chunks after sync.
const rootAssetsDir = join(rootDir, "assets");
if (existsSync(rootAssetsDir)) {
  const entries = readdirSync(rootAssetsDir);
  if (entries.length === 0) {
    rmSync(rootAssetsDir, { force: true, recursive: true });
  }
}
