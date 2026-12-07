import { catalogOf } from "../content/catalog.ts";
import { emptySubject, migrateLegacy, parseImport, subjectTally } from "./model.ts";
import { createProgressStore } from "./store.ts";
import { LEGACY_KEY, PROGRESS_KEY } from "./schema.ts";

const slugs = catalogOf("clean-code").materi.map((m) => m.slug);
const LEGACY = {
  pg: { Q001: "ok", Q002: "no" }, read: { 0: 1, 2: 1 }, cards: { I01: "known", S01: "again" },
  isian: { I01: "ok" }, tasks: { C1: 1, R2: 1, D3: 1 }, plan: { 0: 1 }, kasus: { K1: 1 },
  quiz: { best: 8, plays: 3 }, exams: [{ date: "1 Des 2026", total: 72 }],
  mc: [{ date: "1 Des 2026", n: 10, ok: 7, exam: false }],
};

function memoryStorage(initial: Record<string, string> = {}) {
  const data = { ...initial };
  return { data, getItem: (k: string) => data[k] ?? null, setItem: (k: string, v: string) => { data[k] = v; }, removeItem: (k: string) => { delete data[k]; } };
}

describe("migrateLegacy", () => {
  it("memetakan semua bagian data lama", () => {
    const p = migrateLegacy(LEGACY, slugs)!;
    expect(p.materi).toEqual({ [slugs[0]!]: "done", [slugs[2]!]: "done" });
    expect(p.pg).toEqual({ Q001: "ok", Q002: "no" });
    expect(p.coding).toEqual({ C1: true });
    expect(p.refactor).toEqual({ R2: true });
    expect(p.diagram).toEqual({ D3: true });
    expect(p.kasus).toEqual({ K1: true });
    expect(p.kartu).toEqual({ I01: "known", S01: "again" });
    expect(p.kuis).toEqual({ best: 8, plays: 3 });
    expect(p.ujian).toEqual([{ at: "1 Des 2026", score: 72 }]);
    expect(p.sesi[0]).toMatchObject({ n: 10, ok: 7, ujian: false });
  });
  it("mengabaikan bentuk yang tidak dikenal", () => {
    expect(migrateLegacy("bukan objek", slugs)).toBeNull();
    expect(migrateLegacy({ pg: { Q1: "aneh" } }, slugs)?.pg).toEqual({});
  });
});

describe("progress store", () => {
  it("memigrasi sekali dari kunci lama bila kunci baru belum ada", () => {
    const storage = memoryStorage({ [LEGACY_KEY]: JSON.stringify(LEGACY) });
    const store = createProgressStore(storage);
    expect(store.getSubject("clean-code").pg.Q001).toBe("ok");
    expect(JSON.parse(storage.data[PROGRESS_KEY]!).version).toBe(1);
  });
  it("tidak menimpa progres baru dengan data lama", () => {
    const first = createProgressStore(memoryStorage());
    first.update("clean-code", (d) => { d.pg.Q9 = "ok"; });
    const storage = memoryStorage({ [PROGRESS_KEY]: first.exportJson(), [LEGACY_KEY]: JSON.stringify(LEGACY) });
    expect(createProgressStore(storage).getSubject("clean-code").pg).toEqual({ Q9: "ok" });
  });
  it("menyimpan perubahan dan memberi tahu pelanggan", () => {
    const storage = memoryStorage();
    const store = createProgressStore(storage);
    let calls = 0;
    store.subscribe(() => calls++);
    store.update("x", (d) => { d.materi.a = "done"; });
    expect(calls).toBe(1);
    expect(createProgressStore(storage).getSubject("x").materi.a).toBe("done");
  });
  it("impor menolak berkas yang tidak valid dan tidak mengubah data", () => {
    const store = createProgressStore(memoryStorage());
    store.update("x", (d) => { d.pg.Q1 = "ok"; });
    expect(store.importJson("{bukan json").ok).toBe(false);
    expect(store.importJson(JSON.stringify({ version: 2 })).ok).toBe(false);
    expect(store.getSubject("x").pg.Q1).toBe("ok");
  });
  it("ekspor lalu impor menghasilkan data yang sama; hapus mengosongkan", () => {
    const a = createProgressStore(memoryStorage());
    a.update("x", (d) => { d.kasus.K1 = true; });
    const b = createProgressStore(memoryStorage());
    expect(b.importJson(a.exportJson()).ok).toBe(true);
    expect(b.getSubject("x").kasus).toEqual({ K1: true });
    b.reset();
    expect(b.getState().subjects).toEqual({});
  });
});

describe("parseImport & subjectTally", () => {
  it("menerima subjek dengan bidang yang hilang", () => {
    const r = parseImport(JSON.stringify({ version: 1, subjects: { a: { pg: { Q1: "ok" } } } }));
    expect(r.ok && r.data.subjects.a?.kasus).toEqual({});
  });
  it("menghitung persen dari bab, soal, dan kasus", () => {
    const p = emptySubject();
    const e = catalogOf("clean-code");
    expect(subjectTally(p, e)).toMatchObject({ done: 0, total: 9 + 272 + 5, percent: 0 });
    p.materi[e.materi[0]!.slug] = "done";
    p.pg.Q1 = "ok"; p.pg.Q2 = "no";
    expect(subjectTally(p, e).done).toBe(2);
  });
});
