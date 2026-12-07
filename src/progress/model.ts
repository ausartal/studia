import type { CatalogEntry } from "../content/catalog.ts";
import { pct } from "../lib/random.ts";
import {
  progressFileSchema, subjectProgressSchema,
  type ProgressFile, type SubjectProgress,
} from "./schema.ts";

export const emptySubject = (): SubjectProgress => subjectProgressSchema.parse({});
export const emptyFile = (): ProgressFile => ({ version: 1, subjects: {} });

const isRecord = (v: unknown): v is Record<string, unknown> => typeof v === "object" && v !== null && !Array.isArray(v);
const asRecord = (v: unknown): Record<string, unknown> => (isRecord(v) ? v : {});

/** Ubah data situs lama (kunci cc_belajar_v1) menjadi progres mata kuliah Clean Code. */
export function migrateLegacy(raw: unknown, materiSlugs: readonly string[]): SubjectProgress | null {
  if (!isRecord(raw)) return null;
  const out: Record<string, unknown> = {};

  const materi: Record<string, "done"> = {};
  for (const idx of Object.keys(asRecord(raw.read))) {
    const slug = materiSlugs[Number(idx)];
    if (slug) materi[slug] = "done";
  }
  out.materi = materi;

  const markOnly = (src: unknown) =>
    Object.fromEntries(Object.entries(asRecord(src)).filter(([, v]) => v === "ok" || v === "no"));
  out.pg = markOnly(raw.pg);
  out.isian = markOnly(raw.isian);

  const bucket: Record<string, Record<string, true>> = { coding: {}, refactor: {}, diagram: {} };
  for (const id of Object.keys(asRecord(raw.tasks))) {
    const kind = id.startsWith("C") ? "coding" : id.startsWith("R") ? "refactor" : id.startsWith("D") ? "diagram" : null;
    if (kind) (bucket[kind] as Record<string, true>)[id] = true;
  }
  Object.assign(out, bucket);

  out.kasus = Object.fromEntries(Object.keys(asRecord(raw.kasus)).map((k) => [k, true]));
  out.kartu = Object.fromEntries(Object.entries(asRecord(raw.cards)).filter(([, v]) => v === "known" || v === "again"));
  out.rencana = Object.fromEntries(Object.keys(asRecord(raw.plan)).map((k) => [k, true]));

  const quiz = asRecord(raw.quiz);
  out.kuis = { best: Math.max(0, Math.trunc(Number(quiz.best) || 0)), plays: Math.max(0, Math.trunc(Number(quiz.plays) || 0)) };

  out.ujian = (Array.isArray(raw.exams) ? raw.exams : []).map((e) => ({ at: String(asRecord(e).date ?? ""), score: Number(asRecord(e).total) || 0 }));
  out.sesi = (Array.isArray(raw.mc) ? raw.mc : []).map((s) => {
    const r = asRecord(s);
    return { at: String(r.date ?? ""), n: Number(r.n) || 0, ok: Number(r.ok) || 0, ujian: Boolean(r.exam) };
  });

  const parsed = subjectProgressSchema.safeParse(out);
  return parsed.success ? parsed.data : null;
}

export type ImportResult = { ok: true; data: ProgressFile } | { ok: false; error: string };

/** Validasi teks JSON hasil ekspor sebelum dipakai menggantikan progres. */
export function parseImport(text: string): ImportResult {
  let raw: unknown;
  try { raw = JSON.parse(text); } catch { return { ok: false, error: "Berkas bukan JSON yang valid." }; }
  const parsed = progressFileSchema.safeParse(raw);
  if (!parsed.success) return { ok: false, error: "Isi berkas tidak cocok dengan format progres Studia." };
  return { ok: true, data: parsed.data };
}

export interface Tally { done: number; total: number; percent: number }

const count = (r: Record<string, unknown>, only?: string) => Object.values(r).filter((v) => only === undefined || v === only).length;

/** Kemajuan satu mata kuliah: bab dibaca, soal benar/selesai, dan kasus selesai terhadap seluruh isinya. */
export function subjectTally(p: SubjectProgress, entry: CatalogEntry): Tally {
  const { stats } = entry;
  const total = stats.materi + stats.soal + stats.kasus;
  const done = Math.min(count(p.materi), stats.materi)
    + Math.min(count(p.pg, "ok"), stats.soalPerJenis.pg)
    + Math.min(count(p.isian, "ok"), stats.soalPerJenis.isian)
    + Math.min(count(p.esai, "ok"), stats.soalPerJenis.esai)
    + Math.min(count(p.coding), stats.soalPerJenis.coding)
    + Math.min(count(p.refactor), stats.soalPerJenis.refactor)
    + Math.min(count(p.diagram), stats.soalPerJenis.diagram)
    + Math.min(count(p.kasus), stats.kasus);
  return { done, total, percent: pct(done, total) };
}
