import type { Isian, Kamus } from "../content/schema.ts";
import { shuffle, type Rng } from "../lib/random.ts";

export interface Card { id: string; topik: string; front: string; back: string; note: string }
export type CardMarks = Record<string, "known" | "again">;

export const KAMUS_TOPIC = "Kamus";

/** Kartu diturunkan saat jalan: tiap istilah kamus dan tiap soal isian menjadi satu kartu. */
export function buildCards(isian: readonly Isian[], kamus: readonly Kamus[]): Card[] {
  const fromKamus = kamus.map((k, i) => ({
    id: `S${String(i + 1).padStart(2, "0")}`,
    topik: KAMUS_TOPIC,
    front: k.ciri,
    back: `${k.nama} (${k.kategori})`,
    note: `Teknik: ${k.teknik.join(", ")}. Prinsip: ${k.prinsip}.`,
  }));
  const fromIsian = isian.map((q) => ({ id: q.id, topik: q.topik, front: q.q.replace(/_{2,}/g, "_____"), back: q.a, note: q.e }));
  return [...fromKamus, ...fromIsian];
}

export function filterDeck(cards: readonly Card[], topic: string, onlyNew: boolean, marks: CardMarks): Card[] {
  return cards.filter((c) => (topic === "Semua" || c.topik === topic) && (!onlyNew || marks[c.id] !== "known"));
}

export const orderDeck = (deck: readonly Card[], shuffled: boolean, rng?: Rng): string[] =>
  (shuffled ? shuffle(deck, rng) : [...deck]).map((c) => c.id);
