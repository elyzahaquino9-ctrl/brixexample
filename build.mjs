import { cp, mkdir, readFile, readdir, rm, stat } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import path from "node:path";

const projectRoot = path.dirname(fileURLToPath(import.meta.url));
const outputDirectory = path.join(projectRoot, "dist");
const pages = ["index.html", "products.html"];
const assetPattern = /(?:src|href)="(assets\/[^"]+)"/g;

for (const page of pages) {
  const contents = await readFile(path.join(projectRoot, page), "utf8");
  for (const [, assetPath] of contents.matchAll(assetPattern)) {
    const asset = path.resolve(projectRoot, assetPath);
    if (!asset.startsWith(path.join(projectRoot, "assets") + path.sep)) {
      throw new Error(`Asset path escapes the assets directory: ${assetPath}`);
    }
    await stat(asset);
  }
}

await rm(outputDirectory, { recursive: true, force: true });
await mkdir(outputDirectory, { recursive: true });

for (const page of pages) {
  await cp(path.join(projectRoot, page), path.join(outputDirectory, page));
}

await cp(path.join(projectRoot, "assets"), path.join(outputDirectory, "assets"), { recursive: true });

const assetCount = (await readdir(path.join(outputDirectory, "assets"), { recursive: true })).length;
console.log(`Built ${pages.length} pages and ${assetCount} asset entries into dist/.`);
