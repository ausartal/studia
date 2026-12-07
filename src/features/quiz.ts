import type { Kamus } from "../content/schema.ts";
import { sample, shuffle, type Rng } from "../lib/random.ts";

export interface QuizItem { entry: Kamus; options: Kamus[] }

export const QUIZ_SIZE = 10;

/** Satu soal per istilah: pilih 4 nama, dua pengecoh dari kategori sama bila ada. */
export function buildQuiz(kamus: readonly Kamus[], rng: Rng = Math.random, size = QUIZ_SIZE): QuizItem[] {
  return sample(kamus, size, rng).map((entry) => {
    const same = kamus.filter((k) => k.nama !== entry.nama && k.kategori === entry.kategori);
    const other = kamus.filter((k) => k.nama !== entry.nama && k.kategori !== entry.kategori);
    const wrong = [...sample(same, 2, rng), ...sample(other, 3, rng)].slice(0, 3);
    return { entry, options: shuffle([entry, ...wrong], rng) };
  });
}

export const quizVerdict = (score: number, size: number): string =>
  score >= size * 0.9 ? "Tajam sekali." : score >= size * 0.7 ? "Bagus, tinggal merapikan beberapa pembeda." : "Ulangi kamus, lalu coba lagi.";
