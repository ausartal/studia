import { LEGACY_SUBJECT } from "../content/legacy.ts";

const LATIHAN = new Set(["pg", "isian", "coding", "refactor", "diagram"]);

/** Petakan hash situs lama (#/materi/3 dan seterusnya) ke path baru. null bila tidak dikenal. */
export function mapLegacyHash(hash: string, materiSlugs: readonly string[], subject = LEGACY_SUBJECT): string | null {
  if (!hash.startsWith("#/")) return null;
  const path = hash.replace(/^#\//, "").replace(/\/+$/, "");
  const base = `/${subject}`;
  if (path === "") return base;

  const parts = path.split("/");
  const [head, arg] = parts;
  switch (head) {
    case "materi": {
      if (parts.length === 1) return `${base}/materi`;
      const slug = materiSlugs[Number(arg) - 1];
      return slug ? `${base}/materi/${slug}` : null;
    }
    case "smell": return `${base}/kamus`;
    case "kartu": return `${base}/kartu`;
    case "tebak": return `${base}/kuis`;
    case "kasus": return arg && /^K\d+$/i.test(arg) ? `${base}/kasus/${arg.toLowerCase()}` : `${base}/kasus`;
    case "latihan": return arg && LATIHAN.has(arg) ? `${base}/latihan/${arg}` : null;
    case "diagram": return `${base}/alat/diagram`;
    case "ujian": return `${base}/ujian`;
    default: return null;
  }
}
