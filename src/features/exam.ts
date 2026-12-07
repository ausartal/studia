import type { Coding, Diagram, Isian, Refactor, Ujian } from "../content/schema.ts";
import { sample, type Rng } from "../lib/random.ts";

export interface ExamPaper { isian: Isian[]; coding: Coding[]; refactor: Refactor[]; diagram: Diagram[] }

export interface ExamPools { isian: Isian[]; coding: Coding[]; refactor: Refactor[]; diagram: Diagram[] }

export function pickExam(pools: ExamPools, jumlah: Ujian["jumlah"], rng?: Rng): ExamPaper {
  return {
    isian: sample(pools.isian, jumlah.isian, rng),
    coding: sample(pools.coding, jumlah.coding, rng),
    refactor: sample(pools.refactor, jumlah.refactor, rng),
    diagram: sample(pools.diagram, jumlah.diagram, rng),
  };
}

export type Part = keyof Ujian["bobot"];
export interface ExamGrades { isianOk: number; isianTotal: number; coding: number; refactor: number; diagram: number }
export interface ExamScore { parts: Record<Part, number>; total: number }

/** Nilai tiap bagian = persentase penilaian diri dikali bobot. Total 0 sampai 100. */
export function scoreExam(bobot: Ujian["bobot"], g: ExamGrades): ExamScore {
  const parts: Record<Part, number> = {
    isian: g.isianTotal ? Math.round((g.isianOk / g.isianTotal) * bobot.isian) : 0,
    coding: Math.round((g.coding / 100) * bobot.coding),
    refactor: Math.round((g.refactor / 100) * bobot.refactor),
    diagram: Math.round((g.diagram / 100) * bobot.diagram),
  };
  return { parts, total: parts.isian + parts.coding + parts.refactor + parts.diagram };
}

export const examVerdict = (total: number): string =>
  total >= 80 ? "Siap. Pertahankan ritme latihan."
  : total >= 60 ? "Cukup baik. Ulangi bagian dengan nilai terendah."
  : "Masih ada celah. Kembali ke kamus dan kasus, lalu coba lagi.";

export function formatClock(totalSeconds: number): string {
  const s = Math.max(0, Math.floor(totalSeconds));
  return `${String(Math.floor(s / 60)).padStart(2, "0")}:${String(s % 60).padStart(2, "0")}`;
}

export const secondsLeft = (startedAt: number, limitSeconds: number, now = Date.now()): number =>
  Math.max(0, limitSeconds - Math.floor((now - startedAt) / 1000));

/** Tanggal ISO diformat lokal; teks lama dari situs sebelumnya ditampilkan apa adanya. */
export function formatAt(at: string): string {
  const t = Date.parse(at);
  return Number.isNaN(t) ? at : new Date(t).toLocaleString("id-ID", { dateStyle: "medium", timeStyle: "short" });
}
