import type { Pg } from "../content/schema.ts";
import { pct, shuffle, type Rng } from "../lib/random.ts";

export type Pool = "prio" | "baru" | "salah" | "acak";
export type Marks = Record<string, "ok" | "no">;
export interface McOptions { topics: readonly string[]; pool: Pool; n: number | "all"; levels?: readonly number[] }

export const POOLS: { id: Pool; label: string; hint: string }[] = [
  { id: "prio", label: "Prioritas", hint: "Soal yang belum dijawab dan yang pernah salah diambil lebih dulu." },
  { id: "baru", label: "Belum dijawab", hint: "Hanya soal yang belum pernah kamu jawab." },
  { id: "salah", label: "Yang salah", hint: "Hanya soal yang terakhir kamu jawab salah." },
  { id: "acak", label: "Semua", hint: "Acak dari semua soal, termasuk yang sudah benar." },
];

export interface TopicSummary { topik: string; total: number; ok: number; no: number }

export function topicSummaries(pg: readonly Pg[], marks: Marks): TopicSummary[] {
  const map = new Map<string, TopicSummary>();
  for (const q of pg) {
    const t = map.get(q.topik) ?? { topik: q.topik, total: 0, ok: 0, no: 0 };
    t.total++;
    if (marks[q.id] === "ok") t.ok++;
    if (marks[q.id] === "no") t.no++;
    map.set(q.topik, t);
  }
  return [...map.values()];
}

export function poolOf(pg: readonly Pg[], marks: Marks, o: McOptions): Pg[] {
  return pg.filter((q) => {
    if (o.topics.length && !o.topics.includes(q.topik)) return false;
    if (o.levels?.length && (q.level === undefined || !o.levels.includes(q.level))) return false;
    const s = marks[q.id];
    return o.pool === "baru" ? !s : o.pool === "salah" ? s === "no" : true;
  });
}

export function pickQuestions(pg: readonly Pg[], marks: Marks, o: McOptions, rng: Rng = Math.random): string[] {
  let pool = shuffle(poolOf(pg, marks, o), rng);
  if (o.pool === "prio") {
    const rank = (q: Pg) => { const s = marks[q.id]; return s ? (s === "no" ? 1 : 2) : 0; };
    pool = pool.sort((a, b) => rank(a) - rank(b));
  }
  const n = o.n === "all" ? pool.length : Math.min(o.n, pool.length);
  return shuffle(pool.slice(0, n), rng).map((q) => q.id);
}

export interface SessionScore {
  n: number; ok: number; skipped: number; percent: number;
  wrong: Pg[];
  byTopic: { topik: string; n: number; ok: number }[];
}

export function scoreSession(ids: readonly string[], byId: Record<string, Pg>, picks: Record<string, number>): SessionScore {
  const rows = ids.map((id) => byId[id]).filter((q): q is Pg => Boolean(q));
  const ok = rows.filter((q) => picks[q.id] === q.ans).length;
  const topics = new Map<string, { n: number; ok: number }>();
  for (const q of rows) {
    const t = topics.get(q.topik) ?? { n: 0, ok: 0 };
    t.n++;
    if (picks[q.id] === q.ans) t.ok++;
    topics.set(q.topik, t);
  }
  return {
    n: rows.length, ok,
    skipped: rows.filter((q) => picks[q.id] === undefined).length,
    percent: pct(ok, rows.length),
    wrong: rows.filter((q) => picks[q.id] !== q.ans),
    byTopic: [...topics].map(([topik, v]) => ({ topik, ...v })),
  };
}

export const verdict = (percent: number): string =>
  percent >= 85 ? "Sudah kuat. Soal ujian dengan pola seperti ini seharusnya aman."
  : percent >= 60 ? "Cukup baik. Ulangi soal yang salah, lalu coba sesi baru."
  : "Masih banyak celah. Baca lagi bab terkait di materi, lalu ulangi soal yang salah.";
