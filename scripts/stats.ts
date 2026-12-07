import { existsSync, readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

export const EXERCISE_KINDS = ["pg", "isian", "esai", "coding", "refactor", "diagram"] as const;
export type ExerciseKind = (typeof EXERCISE_KINDS)[number];

export interface SubjectStats {
  materi: number;
  kasus: number;
  soal: number;
  soalPerJenis: Record<ExerciseKind, number>;
}

function readJson(path: string): unknown {
  return JSON.parse(readFileSync(path, "utf8"));
}

function countItems(dir: string, kind: ExerciseKind): number {
  const bankPath = join(dir, "bank.json");
  if (existsSync(bankPath)) {
    const bank = readJson(bankPath);
    if (typeof bank === "object" && bank !== null) {
      const items = (bank as Record<string, unknown>)[kind];
      if (Array.isArray(items)) return items.length;
    }
  }
  const ownPath = join(dir, `${kind}.json`);
  if (existsSync(ownPath)) {
    const items = readJson(ownPath);
    if (Array.isArray(items)) return items.length;
  }
  return 0;
}

function countEntries(dir: string, test: (name: string, isDir: boolean) => boolean): number {
  if (!existsSync(dir)) return 0;
  return readdirSync(dir, { withFileTypes: true }).filter((e) => test(e.name, e.isDirectory())).length;
}

/** Hitung statistik satu mata kuliah dari folder content/<slug>/. Folder kosong menghasilkan nol. */
export function computeStats(dir: string): SubjectStats {
  const soalPerJenis = Object.fromEntries(EXERCISE_KINDS.map((k) => [k, countItems(dir, k)])) as Record<
    ExerciseKind,
    number
  >;
  return {
    materi: countEntries(join(dir, "materi"), (name, isDir) => !isDir && name.endsWith(".md")),
    kasus: countEntries(join(dir, "kasus"), (_name, isDir) => isDir),
    soal: Object.values(soalPerJenis).reduce((a, b) => a + b, 0),
    soalPerJenis,
  };
}
