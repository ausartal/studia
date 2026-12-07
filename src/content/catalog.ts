import raw from "./generated/catalog.json";
import type { CatalogEntry } from "../../scripts/content-loader.ts";

export type { CatalogEntry };

const catalog = raw as Record<string, CatalogEntry>;

export const EMPTY_CATALOG_ENTRY: CatalogEntry = {
  stats: { materi: 0, kasus: 0, soal: 0, soalPerJenis: { pg: 0, isian: 0, esai: 0, coding: 0, refactor: 0, diagram: 0 } },
  kinds: [], materi: [], kasus: [], rencana: [], ujian: null,
};

export function catalogOf(slug: string): CatalogEntry {
  return catalog[slug] ?? EMPTY_CATALOG_ENTRY;
}
