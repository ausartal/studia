import type { SubjectStats } from "../../scripts/stats.ts";
import { catalogOf } from "./catalog.ts";

export type Feature =
  | "materi" | "kamus" | "kartu" | "kuis" | "kasus"
  | "pg" | "isian" | "coding" | "refactor" | "diagram"
  | "alat-diagram" | "ujian";

export interface SubjectDef {
  slug: string;
  title: string;
  tagline: string;
  status: "ready" | "soon";
  features: Feature[];
}

export interface Subject extends SubjectDef {
  stats: SubjectStats;
}

// Satu-satunya tempat yang mengenal mata kuliah. Tambah entri baru di sini
// dan folder content/<slug>/; inti aplikasi tidak perlu diubah.
const DEFS: SubjectDef[] = [
  {
    slug: "clean-code",
    title: "Clean Code",
    tagline: "Kenali code smell, refactor, lalu buktikan perilakunya tidak berubah.",
    status: "ready",
    features: [
      "materi", "kamus", "kartu", "kuis", "kasus",
      "pg", "isian", "coding", "refactor", "diagram",
      "alat-diagram", "ujian",
    ],
  },
  {
    slug: "sqa",
    title: "SQA",
    tagline: "Software Quality Assurance: dari rencana uji sampai standar mutu.",
    status: "soon",
    features: [],
  },
];

export const subjects: Subject[] = DEFS.map((def) => ({ ...def, stats: catalogOf(def.slug).stats }));

export function findSubject(slug: string): Subject | undefined {
  return subjects.find((s) => s.slug === slug);
}

export interface LibraryTotals {
  subjects: number;
  ready: number;
  soal: number;
  materi: number;
}

export function libraryTotals(list: readonly Subject[]): LibraryTotals {
  return {
    subjects: list.length,
    ready: list.filter((s) => s.status === "ready").length,
    soal: list.reduce((sum, s) => sum + s.stats.soal, 0),
    materi: list.reduce((sum, s) => sum + s.stats.materi, 0),
  };
}
