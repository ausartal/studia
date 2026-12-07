import type { SubjectStats } from "../../scripts/stats.ts";
import { catalogOf } from "./catalog.ts";

export type Feature =
  | "materi" | "kamus" | "kartu" | "kuis" | "kasus"
  | "pg" | "isian" | "esai" | "coding" | "refactor" | "diagram"
  | "alat-diagram" | "ujian";

/** Judul bagian kartu kamus untuk mata kuliah yang istilahnya bukan code smell. */
export interface KamusLabels {
  teknik: string;
  prinsip: string;
  pembeda: string;
  snippet: string;
  plainSnippet: boolean;
}

export interface SubjectDef {
  /** Kunci internal: nama folder content/ dan kunci progres. */
  slug: string;
  /** Segmen URL kanonis, mis. "cleancode" untuk studia.scripta.web.id/cleancode. */
  path: string;
  title: string;
  /** Singkatan 2-3 huruf untuk monogram kartu dan sidebar. */
  mark: string;
  tagline: string;
  status: "ready" | "soon";
  features: Feature[];
  kamusLabels?: KamusLabels;
}

export interface Subject extends SubjectDef {
  stats: SubjectStats;
}

// Satu-satunya tempat yang mengenal mata kuliah. Tambah entri baru di sini
// dan folder content/<slug>/; inti aplikasi tidak perlu diubah.
const DEFS: SubjectDef[] = [
  {
    slug: "clean-code",
    path: "cleancode",
    title: "Clean Code",
    mark: "CC",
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
    path: "SQA",
    title: "SQA",
    mark: "QA",
    tagline: "Software Quality Assurance: empat dimensi pengujian, dari manual sampai beta testing.",
    status: "ready",
    features: ["materi", "kamus", "kartu", "kuis", "pg", "isian", "esai"],
    kamusLabels: { teknik: "Contoh dan varian", prinsip: "Kunci mengingat", pembeda: "Pembeda", snippet: "Contoh kasus", plainSnippet: true },
  },
  {
    slug: "devops",
    path: "DevOps",
    title: "DevOps",
    mark: "DO",
    tagline: "Dari container sampai pipeline: kirim aplikasi dengan Docker, lalu amankan tiap tahapnya.",
    status: "ready",
    features: ["materi", "kamus", "kartu", "kuis", "pg", "isian", "esai"],
    kamusLabels: { teknik: "Contoh dan varian", prinsip: "Kunci mengingat", pembeda: "Pembeda", snippet: "Contoh", plainSnippet: true },
  },
];

export const subjects: Subject[] = DEFS.map((def) => ({ ...def, stats: catalogOf(def.slug).stats }));

/** Cari mata kuliah dari segmen URL: path kanonis (tanpa peduli huruf besar) atau slug lama. */
export function findSubject(segment: string): Subject | undefined {
  const key = segment.toLowerCase();
  return subjects.find((s) => s.path.toLowerCase() === key || s.slug === key);
}

/** URL dasar sebuah mata kuliah, mis. "/cleancode". Jatuh ke slug bila tidak dikenal. */
export function subjectUrl(slugOrPath: string): string {
  return `/${findSubject(slugOrPath)?.path ?? slugOrPath}`;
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
