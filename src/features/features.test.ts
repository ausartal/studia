import type { Isian, Kamus, Pg } from "../content/schema.ts";
import { buildCards, filterDeck } from "./cards.ts";
import { examVerdict, formatClock, pickExam, scoreExam, secondsLeft } from "./exam.ts";
import { pickQuestions, poolOf, scoreSession, topicSummaries } from "./mc.ts";
import { buildQuiz } from "./quiz.ts";
import { mapLegacyHash } from "../legacy/legacyHash.ts";
import { renderMarkdown } from "../components/Markdown.tsx";

const seq = (): (() => number) => { let s = 0.37; return () => (s = (s * 9301 + 49297) % 233280 / 233280); };
const kamus = (n: number): Kamus[] => Array.from({ length: n }, (_, i) => ({ nama: `K${i}`, kategori: i % 2 ? "A" : "B", ciri: `ciri ${i}`, teknik: ["t"], prinsip: "p", pembeda: "d", snippet: "x" }));
const isian: Isian[] = [{ id: "I01", topik: "Dasar", level: 1, q: "KISS adalah ____ simple", a: "keep it", e: "e" }, { id: "I02", topik: "Lain", level: 2, q: "q2", a: "a2", e: "e2" }];
const pg: Pg[] = Array.from({ length: 6 }, (_, i) => ({ id: `Q${i}`, topik: i < 3 ? "T1" : "T2", q: "q", opts: ["a", "b", "c", "d"], ans: i % 4, e: "e" }));

describe("kartu kilat", () => {
  it("menurunkan kartu dari kamus dan isian dengan id lama", () => {
    const cards = buildCards(isian, kamus(2));
    expect(cards.map((c) => c.id)).toEqual(["S01", "S02", "I01", "I02"]);
    expect(cards[2]!.front).toBe("KISS adalah _____ simple");
  });
  it("memfilter topik dan yang belum hafal", () => {
    const cards = buildCards(isian, kamus(2));
    expect(filterDeck(cards, "Dasar", false, {}).map((c) => c.id)).toEqual(["I01"]);
    expect(filterDeck(cards, "Semua", true, { S01: "known", I01: "again" }).map((c) => c.id)).toEqual(["S02", "I01", "I02"]);
  });
});

describe("kuis", () => {
  it("memberi 4 pilihan unik yang memuat jawaban benar", () => {
    const quiz = buildQuiz(kamus(14), seq());
    expect(quiz).toHaveLength(10);
    for (const it of quiz) {
      expect(it.options).toHaveLength(4);
      expect(new Set(it.options.map((o) => o.nama)).size).toBe(4);
      expect(it.options).toContain(it.entry);
    }
  });
});

describe("pilihan ganda", () => {
  it("meringkas topik dan memilih soal menurut kolam", () => {
    const marks = { Q0: "ok", Q1: "no" } as const;
    expect(topicSummaries(pg, marks)[0]).toEqual({ topik: "T1", total: 3, ok: 1, no: 1 });
    expect(poolOf(pg, marks, { topics: [], pool: "baru", n: "all" })).toHaveLength(4);
    expect(poolOf(pg, marks, { topics: [], pool: "salah", n: "all" }).map((q) => q.id)).toEqual(["Q1"]);
    expect(poolOf(pg, marks, { topics: ["T2"], pool: "acak", n: "all" })).toHaveLength(3);
  });
  it("prioritas mengambil yang belum dijawab dulu", () => {
    const marks = { Q0: "ok", Q1: "ok", Q2: "no" } as const;
    const ids = pickQuestions(pg, marks, { topics: [], pool: "prio", n: 3 }, seq());
    expect(ids.sort()).toEqual(["Q3", "Q4", "Q5"]);
  });
  it("menilai sesi", () => {
    const byId = Object.fromEntries(pg.map((q) => [q.id, q]));
    const s = scoreSession(["Q0", "Q1", "Q2"], byId, { Q0: 0, Q1: 3 });
    expect(s).toMatchObject({ n: 3, ok: 1, skipped: 1, percent: 33 });
    expect(s.wrong.map((q) => q.id)).toEqual(["Q1", "Q2"]);
  });
});

describe("ujian", () => {
  it("menghitung nilai berbobot seperti situs lama", () => {
    const bobot = { isian: 40, coding: 20, refactor: 25, diagram: 15 };
    const s = scoreExam(bobot, { isianOk: 7, isianTotal: 10, coding: 50, refactor: 75, diagram: 100 });
    expect(s.parts).toEqual({ isian: 28, coding: 10, refactor: 19, diagram: 15 });
    expect(s.total).toBe(72);
    expect(scoreExam(bobot, { isianOk: 0, isianTotal: 0, coding: 0, refactor: 0, diagram: 0 }).total).toBe(0);
    expect(examVerdict(85)).toMatch(/Siap/);
  });
  it("menyusun kertas sesuai jumlah dan menghitung sisa waktu", () => {
    const paper = pickExam({ isian: Array(20).fill(isian[0]), coding: [], refactor: [], diagram: [] }, { isian: 10, coding: 1, refactor: 1, diagram: 1 });
    expect(paper.isian).toHaveLength(10);
    expect(paper.coding).toHaveLength(0);
    expect(formatClock(5400)).toBe("90:00");
    expect(secondsLeft(1000, 60, 1000 + 30_500)).toBe(30);
    expect(secondsLeft(0, 60, 99_999)).toBe(0);
  });
});

describe("hash lama", () => {
  const slugs = ["dasar", "bloaters"];
  it("memetakan rute lama ke rute baru", () => {
    expect(mapLegacyHash("#/materi/2", slugs)).toBe("/clean-code/materi/bloaters");
    expect(mapLegacyHash("#/smell", slugs)).toBe("/clean-code/kamus");
    expect(mapLegacyHash("#/tebak", slugs)).toBe("/clean-code/kuis");
    expect(mapLegacyHash("#/kasus/K3", slugs)).toBe("/clean-code/kasus/k3");
    expect(mapLegacyHash("#/latihan/refactor", slugs)).toBe("/clean-code/latihan/refactor");
    expect(mapLegacyHash("#/diagram", slugs)).toBe("/clean-code/alat/diagram");
    expect(mapLegacyHash("#/", slugs)).toBe("/clean-code");
  });
  it("mengabaikan hash biasa dan rute tidak dikenal", () => {
    expect(mapLegacyHash("#bab-2", slugs)).toBeNull();
    expect(mapLegacyHash("#/materi/99", slugs)).toBeNull();
    expect(mapLegacyHash("#/aneh", slugs)).toBeNull();
    expect(mapLegacyHash("", slugs)).toBeNull();
  });
});

describe("markdown", () => {
  it("membuang skrip dan atribut berbahaya", () => {
    const html = renderMarkdown('halo <script>alert(1)</script> <img src=x onerror="alert(2)"> **tebal**');
    expect(html).not.toMatch(/<script|onerror/);
    expect(html).toContain("<strong>tebal</strong>");
  });
});
