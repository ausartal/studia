// Dijalankan lewat `node scripts/build-content.ts` (predev, prebuild, pretest).
// Memvalidasi content/<slug>/ dengan zod, lalu menulis hasilnya ke src/content/generated/.
import { mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { loadSubject, type CatalogEntry } from "./content-loader.ts";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const contentDir = join(root, "content");
const outDir = join(root, "src", "content", "generated");

rmSync(outDir, { recursive: true, force: true });
mkdirSync(outDir, { recursive: true });

const catalog: Record<string, CatalogEntry> = {};
const failures: string[] = [];

for (const entry of readdirSync(contentDir, { withFileTypes: true })) {
  if (!entry.isDirectory()) continue;
  const { errors, data } = loadSubject(join(contentDir, entry.name));
  failures.push(...errors.map((e) => `[${entry.name}] ${e}`));
  catalog[entry.name] = data.catalog;
  const subjectOut = join(outDir, entry.name);
  mkdirSync(subjectOut, { recursive: true });
  for (const [kind, items] of Object.entries(data.files)) {
    writeFileSync(join(subjectOut, `${kind}.json`), JSON.stringify(items));
  }
}

if (failures.length) {
  console.error(`\nKonten tidak valid (${failures.length} masalah):\n`);
  failures.forEach((f) => console.error(`  - ${f}`));
  console.error("");
  process.exit(1);
}

writeFileSync(join(outDir, "catalog.json"), JSON.stringify(catalog, null, 2) + "\n");
console.log(`konten ok: ${Object.keys(catalog).join(", ")}`);
