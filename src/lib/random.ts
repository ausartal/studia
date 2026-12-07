export type Rng = () => number;

export function shuffle<T>(items: readonly T[], rng: Rng = Math.random): T[] {
  const a = items.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [a[i], a[j]] = [a[j] as T, a[i] as T];
  }
  return a;
}

export const sample = <T,>(items: readonly T[], n: number, rng: Rng = Math.random): T[] => shuffle(items, rng).slice(0, n);

export const pct = (part: number, whole: number): number => (whole ? Math.round((part * 100) / whole) : 0);
