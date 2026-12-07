import { featureChips } from "./features.ts";
import { libraryTotals, subjects, type Subject } from "./subjects.ts";

const zero = { materi: 0, kasus: 0, soal: 0, soalPerJenis: { pg: 0, isian: 0, esai: 0, coding: 0, refactor: 0, diagram: 0 } };

describe("libraryTotals", () => {
  it("menjumlahkan soal dan bab, menghitung yang siap", () => {
    const list: Subject[] = [
      { slug: "a", path: "a", title: "A", mark: "A", tagline: "", status: "ready", features: [], stats: { ...zero, materi: 3, soal: 10 } },
      { slug: "b", path: "b", title: "B", mark: "B", tagline: "", status: "soon", features: [], stats: zero },
    ];
    expect(libraryTotals(list)).toEqual({ subjects: 2, ready: 1, soal: 10, materi: 3 });
  });

  it("registry nyata punya slug unik dan satu mata kuliah siap berisi soal", () => {
    expect(new Set(subjects.map((s) => s.slug)).size).toBe(subjects.length);
    expect(subjects.find((s) => s.status === "ready")?.stats.soal).toBeGreaterThan(0);
  });
});

describe("featureChips", () => {
  it("menggabungkan lima jenis latihan menjadi satu chip", () => {
    const chips = featureChips(["materi", "pg", "isian", "coding", "refactor", "diagram", "ujian"]);
    expect(chips).toContain("5 jenis latihan");
    expect(chips).not.toContain("pg");
  });
  it("kosong bila tanpa fitur", () => expect(featureChips([])).toEqual([]));
});
