import { existsSync, readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import type { ZodType } from "zod";
import {
  bankSchema, codingSchema, diagramSchema, esaiSchema, isianSchema, kamusSchema, kasusSchema, pgSchema, refactorSchema,
  rencanaSchema, ujianSchema,
  type ContentMap, type Kasus, type Materi, type Rencana, type Ujian,
} from "../src/content/schema.ts";
import { computeStats, EXERCISE_KINDS, type SubjectStats } from "./stats.ts";

export interface CatalogEntry {
  stats: SubjectStats;
  kinds: (keyof ContentMap)[];
  materi: { slug: string; judul: string; menit: number }[];
  kasus: { id: string; judul: string; kategori: string }[];
  rencana: Rencana;
  ujian: Ujian | null;
}

export interface LoadedSubject {
  files: Partial<ContentMap>;
  catalog: CatalogEntry;
}

const SCHEMAS: Record<(typeof EXERCISE_KINDS)[number], ZodType> = {
  pg: pgSchema, isian: isianSchema, esai: esaiSchema, coding: codingSchema, refactor: refactorSchema, diagram: diagramSchema,
};
const LATIHAN_ROUTES = new Set(EXERCISE_KINDS as readonly string[]);

const read = (path: string) => readFileSync(path, "utf8").replace(/\r\n/g, "\n");
const readJson = (path: string): unknown => JSON.parse(read(path));

function issues(error: { issues: { path: PropertyKey[]; message: string }[] }): string[] {
  return error.issues.map((i) => `${i.path.map(String).join(".") || "(akar)"}: ${i.message}`);
}

function javaFiles(dir: string, errors: string[], label: string) {
  if (!existsSync(dir)) {
    errors.push(`${label}: folder tidak ada`);
    return [];
  }
  return readdirSync(dir)
    .filter((f) => f.endsWith(".java"))
    .sort()
    .map((file) => ({ file, code: read(join(dir, file)) }));
}

function slugOf(fileName: string): string {
  return fileName.replace(/^\d+_/, "").replace(/\.md$/, "").toLowerCase().replace(/_/g, "-");
}

function loadMateri(dir: string, errors: string[]): Materi[] {
  const folder = join(dir, "materi");
  if (!existsSync(folder)) return [];
  return readdirSync(folder)
    .filter((f) => /^\d+_.+\.md$/.test(f))
    .sort()
    .map((f) => {
      const md = read(join(folder, f));
      const heading = /^# (.+)$/m.exec(md);
      if (!heading || !heading[1]) errors.push(`materi/${f}: tidak ada heading # di awal`);
      const judul = (heading?.[1] ?? f).replace(/^\d+\.\s*/, "").trim();
      const words = md.split(/\s+/).length;
      return { slug: slugOf(f), judul, menit: Math.max(3, Math.round(words / 190)), md };
    });
}

function loadKasus(dir: string, errors: string[]): Kasus[] {
  const folder = join(dir, "kasus");
  if (!existsSync(folder)) return [];
  const out: Kasus[] = [];
  for (const entry of readdirSync(folder, { withFileTypes: true }).filter((e) => e.isDirectory()).sort((a, b) => a.name.localeCompare(b.name, "en", { numeric: true }))) {
    const base = join(folder, entry.name);
    const label = `kasus/${entry.name}`;
    const need = ["soal.md", "kunci.md", "before.txt", "after.txt", "diagram.mmd"];
    const missing = need.filter((n) => !existsSync(join(base, n)));
    if (missing.length) {
      errors.push(`${label}: berkas hilang (${missing.join(", ")})`);
      continue;
    }
    const soal = read(join(base, "soal.md"));
    const heading = /^# (.+)$/m.exec(soal)?.[1] ?? "";
    const judul = heading.replace(new RegExp(`^${entry.name}\\s*[-:·]\\s*`, "i"), "").trim();
    const kategori = /Kategori latihan:\s*\*\*(.+?)\*\*/.exec(soal)?.[1] ?? "";
    const item = {
      id: entry.name, judul, kategori, soal, kunci: read(join(base, "kunci.md")),
      before: read(join(base, "before.txt")), after: read(join(base, "after.txt")),
      diagram: read(join(base, "diagram.mmd")),
      orig: javaFiles(join(base, "orig"), errors, `${label}/orig`),
      sol: javaFiles(join(base, "sol"), errors, `${label}/sol`),
    };
    const parsed = kasusSchema.safeParse(item);
    if (parsed.success && parsed.data.before.trim() !== parsed.data.after.trim()) {
      errors.push(`${label}: output after.txt berbeda dari before.txt (perilaku berubah)`);
    }
    if (parsed.success) out.push(parsed.data);
    else errors.push(...issues(parsed.error).map((m) => `${label}: ${m}`));
  }
  return out;
}

function uniqueIds(kind: string, items: { id: string }[], errors: string[]) {
  const seen = new Set<string>();
  for (const it of items) {
    if (seen.has(it.id)) errors.push(`${kind}: id ganda ${it.id}`);
    seen.add(it.id);
  }
}

/** Berkas rujukan: tiap soal ngoding/refactor harus punya folder kode di kode-ngoding/ atau kode-refactor/. */
function checkCodeRefs(dir: string, files: Partial<ContentMap>, errors: string[]) {
  for (const c of files.coding ?? []) {
    const base = join(dir, "kode-ngoding", c.id);
    for (const f of c.solusi) if (!existsSync(join(base, "sol", f.file))) errors.push(`coding ${c.id}: kode-ngoding/${c.id}/sol/${f.file} tidak ada`);
    for (const n of ["Main.java", "expected.txt"]) if (!existsSync(join(base, n))) errors.push(`coding ${c.id}: kode-ngoding/${c.id}/${n} tidak ada`);
  }
  for (const r of files.refactor ?? []) {
    const base = join(dir, "kode-refactor", r.id);
    const afterPath = join(base, "after.txt");
    if (existsSync(afterPath)) {
      r.after = read(afterPath);
      if (r.after.trim() !== r.before.trim()) errors.push(`refactor ${r.id}: output after.txt berbeda dari before (perilaku berubah)`);
    }
    for (const f of r.orig) if (!existsSync(join(base, "orig", f.file))) errors.push(`refactor ${r.id}: kode-refactor/${r.id}/orig/${f.file} tidak ada`);
    for (const f of r.sol) if (!existsSync(join(base, "sol", f.file))) errors.push(`refactor ${r.id}: kode-refactor/${r.id}/sol/${f.file} tidak ada`);
    if (!existsSync(join(base, "before.txt"))) errors.push(`refactor ${r.id}: kode-refactor/${r.id}/before.txt tidak ada`);
    if (!existsSync(afterPath)) errors.push(`refactor ${r.id}: kode-refactor/${r.id}/after.txt tidak ada`);
  }
}

function checkRencana(rencana: Rencana, files: Partial<ContentMap>, materi: Materi[], kasus: Kasus[], errors: string[]) {
  const ok = new Set<string>(["kartu", "kuis", "kamus", "ujian", "alat/diagram", "materi", "kasus"]);
  materi.forEach((m) => ok.add(`materi/${m.slug}`));
  kasus.forEach((k) => ok.add(`kasus/${k.id.toLowerCase()}`));
  LATIHAN_ROUTES.forEach((k) => ok.add(`latihan/${k}`));
  for (const day of rencana) for (const t of day.tautan) if (!ok.has(t.ke)) errors.push(`rencana ${day.hari}: tautan "${t.ke}" tidak menuju halaman yang ada`);
  void files;
}

/** Baca dan validasi satu folder content/<slug>/. Semua masalah dikumpulkan di `errors`. */
export function loadSubject(dir: string): { errors: string[]; data: LoadedSubject } {
  const errors: string[] = [];
  const files: Partial<ContentMap> = {};

  const bankPath = join(dir, "bank.json");
  let bank: Record<string, unknown> = {};
  if (existsSync(bankPath)) {
    const raw = readJson(bankPath);
    const parsed = bankSchema.safeParse(raw);
    if (!parsed.success) errors.push(...issues(parsed.error).map((m) => `bank.json: ${m}`));
    else bank = parsed.data;
  }
  for (const kind of EXERCISE_KINDS) {
    let items = bank[kind] as unknown[] | undefined;
    const own = join(dir, `${kind}.json`);
    if (!items && existsSync(own)) {
      const parsed = SCHEMAS[kind].array().safeParse(readJson(own));
      if (parsed.success) items = parsed.data;
      else errors.push(...issues(parsed.error).map((m) => `${kind}.json: ${m}`));
    }
    if (items && items.length) {
      (files as Record<string, unknown>)[kind] = items;
      uniqueIds(kind, items as { id: string }[], errors);
    }
  }

  const kamusPath = ["kamus.json", "smells.json"].map((n) => join(dir, n)).find(existsSync);
  if (kamusPath) {
    const parsed = kamusSchema.array().safeParse(readJson(kamusPath));
    if (parsed.success) {
      files.kamus = parsed.data;
      const names = new Set<string>();
      parsed.data.forEach((k) => { if (names.has(k.nama)) errors.push(`kamus: nama ganda ${k.nama}`); names.add(k.nama); });
    } else errors.push(...issues(parsed.error).map((m) => `kamus: ${m}`));
  }

  const materi = loadMateri(dir, errors);
  if (materi.length) files.materi = materi;
  const kasus = loadKasus(dir, errors);
  if (kasus.length) files.kasus = kasus;
  checkCodeRefs(dir, files, errors);

  let rencana: Rencana = [];
  if (existsSync(join(dir, "rencana.json"))) {
    const parsed = rencanaSchema.safeParse(readJson(join(dir, "rencana.json")));
    if (parsed.success) rencana = parsed.data;
    else errors.push(...issues(parsed.error).map((m) => `rencana.json: ${m}`));
  }
  checkRencana(rencana, files, materi, kasus, errors);

  let ujian: Ujian | null = null;
  if (existsSync(join(dir, "ujian.json"))) {
    const parsed = ujianSchema.safeParse(readJson(join(dir, "ujian.json")));
    if (parsed.success) ujian = parsed.data;
    else errors.push(...issues(parsed.error).map((m) => `ujian.json: ${m}`));
  }

  const catalog: CatalogEntry = {
    stats: computeStats(dir),
    kinds: Object.keys(files) as (keyof ContentMap)[],
    materi: materi.map(({ slug, judul, menit }) => ({ slug, judul, menit })),
    kasus: kasus.map(({ id, judul, kategori }) => ({ id, judul, kategori })),
    rencana,
    ujian,
  };
  return { errors, data: { files, catalog } };
}
