import { catalogOf } from "../content/catalog.ts";
import { LEGACY_SUBJECT } from "../content/legacy.ts";
import { emptyFile, emptySubject, migrateLegacy, parseImport, type ImportResult } from "./model.ts";
import { LEGACY_KEY, PROGRESS_KEY, progressFileSchema, type ProgressFile, type SubjectProgress } from "./schema.ts";

type Listener = () => void;
type StorageLike = Pick<Storage, "getItem" | "setItem" | "removeItem">;



export function createProgressStore(storage: StorageLike | null) {
  const listeners = new Set<Listener>();
  let state: ProgressFile = load();

  function readFile(): ProgressFile | null {
    try {
      const text = storage?.getItem(PROGRESS_KEY);
      if (!text) return null;
      const parsed = progressFileSchema.safeParse(JSON.parse(text));
      return parsed.success ? parsed.data : null;
    } catch { return null; }
  }

  function load(): ProgressFile {
    const existing = readFile();
    if (existing) return existing;
    try {
      const legacy = storage?.getItem(LEGACY_KEY);
      if (legacy) {
        const slugs = catalogOf(LEGACY_SUBJECT).materi.map((m) => m.slug);
        const migrated = migrateLegacy(JSON.parse(legacy), slugs);
        if (migrated) {
          const file: ProgressFile = { version: 1, subjects: { [LEGACY_SUBJECT]: migrated } };
          persist(file);
          return file;
        }
      }
    } catch { /* data lama rusak: mulai dari kosong */ }
    return emptyFile();
  }

  function persist(file: ProgressFile) {
    try { storage?.setItem(PROGRESS_KEY, JSON.stringify(file)); } catch { /* penyimpanan penuh atau diblokir */ }
  }

  function commit(next: ProgressFile) {
    state = next;
    persist(next);
    listeners.forEach((l) => l());
  }

  return {
    getState: () => state,
    subscribe(l: Listener) { listeners.add(l); return () => { listeners.delete(l); }; },
    getSubject: (slug: string): SubjectProgress => state.subjects[slug] ?? EMPTY,
    update(slug: string, mutate: (draft: SubjectProgress) => void) {
      const draft = structuredClone(state.subjects[slug] ?? emptySubject());
      mutate(draft);
      commit({ ...state, subjects: { ...state.subjects, [slug]: draft } });
    },
    exportJson: () => JSON.stringify(state, null, 2),
    importJson(text: string): ImportResult {
      const result = parseImport(text);
      if (result.ok) commit(result.data);
      return result;
    },
    reset() { commit(emptyFile()); },
  };
}

const EMPTY = emptySubject();

function browserStorage(): StorageLike | null {
  try { return typeof localStorage === "undefined" ? null : localStorage; } catch { return null; }
}

export const progressStore = createProgressStore(browserStorage());
