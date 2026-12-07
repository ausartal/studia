import type { Feature } from "./subjects.ts";

const PRACTICE: readonly Feature[] = ["pg", "isian", "esai", "coding", "refactor", "diagram"];

const LABELS: Partial<Record<Feature, string>> = {
  materi: "Materi",
  kamus: "Kamus",
  kartu: "Kartu kilat",
  kuis: "Kuis",
  kasus: "Kasus",
  "alat-diagram": "Playground diagram",
  ujian: "Ujian",
};

/** Label chip untuk kartu mata kuliah. Jenis latihan digabung jadi satu chip. */
export function featureChips(features: readonly Feature[]): string[] {
  const chips: string[] = [];
  for (const f of features) {
    if (PRACTICE.includes(f)) continue;
    const label = LABELS[f];
    if (label) chips.push(label);
  }
  const practiceCount = features.filter((f) => PRACTICE.includes(f)).length;
  if (practiceCount > 0) chips.splice(Math.min(chips.length, 5), 0, `${practiceCount} jenis latihan`);
  return chips;
}
