import { cpSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { loadSubject } from "./content-loader.ts";

const REAL = join(import.meta.dirname, "..", "content", "clean-code");
let dir: string;
beforeEach(() => { dir = mkdtempSync(join(tmpdir(), "studia-content-")); cpSync(REAL, dir, { recursive: true }); });
afterEach(() => { rmSync(dir, { recursive: true, force: true }); });

function editBank(fn: (bank: Record<string, Record<string, unknown>[]>) => void) {
  const path = join(dir, "bank.json");
  const bank = JSON.parse(readFileSync(path, "utf8"));
  fn(bank);
  writeFileSync(path, JSON.stringify(bank));
}

describe("loadSubject", () => {
  it("konten Clean Code yang asli valid dan lengkap", () => {
    const { errors, data } = loadSubject(REAL);
    expect(errors).toEqual([]);
    expect(data.catalog.stats).toMatchObject({ materi: 9, kasus: 5, soal: 272 });
    expect(data.catalog.materi[0]).toMatchObject({ slug: "dasar-dan-prinsip" });
    expect(data.catalog.kasus.map((k) => k.id)).toEqual(["K1", "K2", "K3", "K4", "K5"]);
    expect(data.files.pg?.every((q) => typeof q.ans === "number")).toBe(true);
  });

  it("folder kosong tidak menghasilkan galat", () => {
    const empty = mkdtempSync(join(tmpdir(), "studia-empty-"));
    mkdirSync(join(empty, "materi"));
    expect(loadSubject(empty).errors).toEqual([]);
    rmSync(empty, { recursive: true, force: true });
  });

  it("menolak ans di luar jangkauan", () => {
    editBank((b) => { b.pg![0]!.ans = 9; });
    expect(loadSubject(dir).errors.join("\n")).toMatch(/pg\.0\.ans: ans di luar jangkauan/);
  });

  it("menolak id ganda", () => {
    editBank((b) => { b.isian![1]!.id = b.isian![0]!.id; });
    expect(loadSubject(dir).errors).toContain(`isian: id ganda ${(JSON.parse(readFileSync(join(dir, "bank.json"), "utf8")).isian[0] as { id: string }).id}`);
  });

  it("menolak kode Java kosong", () => {
    editBank((b) => { (b.coding![0]!.solusi as { code: string }[])[0]!.code = "  "; });
    expect(loadSubject(dir).errors.join("\n")).toMatch(/coding\.0\.solusi\.0\.code/);
  });

  it("menolak berkas rujukan yang hilang", () => {
    rmSync(join(dir, "kode-ngoding", "C1", "sol", "Cart.java"));
    expect(loadSubject(dir).errors.join("\n")).toMatch(/kode-ngoding\/C1\/sol\/Cart\.java tidak ada/);
  });

  it("menolak refactor yang outputnya berubah", () => {
    writeFileSync(join(dir, "kode-refactor", "R1", "after.txt"), "output lain");
    expect(loadSubject(dir).errors.join("\n")).toMatch(/refactor R1: output after\.txt berbeda/);
  });

  it("menolak materi tanpa heading", () => {
    writeFileSync(join(dir, "materi", "01_Dasar_dan_Prinsip.md"), "tanpa judul");
    expect(loadSubject(dir).errors.join("\n")).toMatch(/tidak ada heading/);
  });

  it("menolak tautan rencana yang tidak menuju halaman", () => {
    writeFileSync(join(dir, "rencana.json"), JSON.stringify([{ hari: "H1", isi: "x", tautan: [{ ke: "materi/tidak-ada", label: "x" }] }]));
    expect(loadSubject(dir).errors.join("\n")).toMatch(/tautan "materi\/tidak-ada"/);
  });
});
