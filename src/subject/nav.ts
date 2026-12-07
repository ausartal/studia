import type { CatalogEntry } from "../content/catalog.ts";
import type { Feature, Subject } from "../content/subjects.ts";
import type { SubjectProgress } from "../progress/schema.ts";

export interface NavItem {
  feature: Feature;
  to: string;
  label: string;
  group: string;
}

const ALL: NavItem[] = [
  { feature: "materi", to: "materi", label: "Materi", group: "Belajar" },
  { feature: "kamus", to: "kamus", label: "Kamus", group: "Belajar" },
  { feature: "kartu", to: "kartu", label: "Kartu kilat", group: "Belajar" },
  { feature: "kuis", to: "kuis", label: "Kuis tebak", group: "Belajar" },
  { feature: "kasus", to: "kasus", label: "Kasus", group: "Praktik" },
  { feature: "pg", to: "latihan/pg", label: "Pilihan ganda", group: "Latihan" },
  { feature: "isian", to: "latihan/isian", label: "Isian", group: "Latihan" },
  { feature: "esai", to: "latihan/esai", label: "Esai", group: "Latihan" },
  { feature: "coding", to: "latihan/coding", label: "Ngoding", group: "Latihan" },
  { feature: "refactor", to: "latihan/refactor", label: "Refactoring", group: "Latihan" },
  { feature: "diagram", to: "latihan/diagram", label: "Class diagram", group: "Latihan" },
  { feature: "alat-diagram", to: "alat/diagram", label: "Playground diagram", group: "Alat" },
  { feature: "ujian", to: "ujian", label: "Simulasi ujian", group: "Ujian" },
];

export function navFor(subject: Pick<Subject, "features">): NavItem[] {
  return ALL.filter((i) => subject.features.includes(i.feature));
}

export function groupNav(items: NavItem[]): { group: string; items: NavItem[] }[] {
  const out: { group: string; items: NavItem[] }[] = [];
  for (const it of items) {
    const g = out.find((x) => x.group === it.group);
    if (g) g.items.push(it); else out.push({ group: it.group, items: [it] });
  }
  return out;
}

/** Hitungan "x/y" kecil di sidebar; null bila fitur tidak punya hitungan. */
export function navCount(feature: Feature, p: SubjectProgress, entry: CatalogEntry): { done: number; total: number } | null {
  const n = entry.stats.soalPerJenis;
  const ok = (r: Record<string, string>) => Object.values(r).filter((v) => v === "ok").length;
  switch (feature) {
    case "materi": return { done: Object.keys(p.materi).length, total: entry.stats.materi };
    case "kasus": return { done: Object.keys(p.kasus).length, total: entry.stats.kasus };
    case "pg": return { done: ok(p.pg), total: n.pg };
    case "isian": return { done: ok(p.isian), total: n.isian };
    case "esai": return { done: ok(p.esai), total: n.esai };
    case "coding": return { done: Object.keys(p.coding).length, total: n.coding };
    case "refactor": return { done: Object.keys(p.refactor).length, total: n.refactor };
    case "diagram": return { done: Object.keys(p.diagram).length, total: n.diagram };
    default: return null;
  }
}
