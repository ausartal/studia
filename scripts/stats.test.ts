import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { computeStats } from "./stats.ts";

let dir: string;
beforeEach(() => { dir = mkdtempSync(join(tmpdir(), "studia-")); });
afterEach(() => { rmSync(dir, { recursive: true, force: true }); });

describe("computeStats", () => {
  it("menghitung bab, kasus, dan soal dari bank.json", () => {
    mkdirSync(join(dir, "materi"));
    writeFileSync(join(dir, "materi", "01_A.md"), "# A");
    writeFileSync(join(dir, "materi", "02_B.md"), "# B");
    mkdirSync(join(dir, "kasus", "K1"), { recursive: true });
    writeFileSync(join(dir, "bank.json"), JSON.stringify({ pg: [1, 2, 3], isian: [1], coding: [], refactor: [1], diagram: [1, 2] }));
    const s = computeStats(dir);
    expect(s).toMatchObject({ materi: 2, kasus: 1, soal: 7, soalPerJenis: { pg: 3, isian: 1, coding: 0, refactor: 1, diagram: 2 } });
  });

  it("membaca berkas per jenis bila bank.json tidak ada", () => {
    writeFileSync(join(dir, "pg.json"), JSON.stringify([1, 2]));
    expect(computeStats(dir).soal).toBe(2);
  });

  it("mengembalikan nol untuk folder kosong", () => {
    expect(computeStats(dir)).toMatchObject({ materi: 0, kasus: 0, soal: 0 });
  });
});
