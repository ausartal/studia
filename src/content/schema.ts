import { z } from "zod";

const text = z.string().refine((s) => s.trim().length > 0, "tidak boleh kosong");
const minutes = z.coerce.number().int().positive();

export const javaFileSchema = z.object({
  file: text.refine((n) => n.endsWith(".java"), "harus berkas .java"),
  code: text,
});

export const pgSchema = z
  .object({
    id: text,
    topik: text,
    q: text,
    opts: z.array(text).min(2).max(6),
    ans: z.coerce.number().int(),
    e: text,
    level: z.coerce.number().int().min(1).max(3).optional(),
  })
  .refine((q) => q.ans >= 0 && q.ans < q.opts.length, { path: ["ans"], message: "ans di luar jangkauan opts" });

export const isianSchema = z.object({
  id: text,
  topik: text,
  level: z.coerce.number().int().min(1).max(3),
  q: text,
  a: text,
  e: text,
});

export const esaiSchema = z.object({
  id: text,
  topik: text,
  jenis: text,
  level: z.coerce.number().int().min(1).max(3),
  waktu: minutes,
  soal: text,
  kunci: text,
  rubrik: z.array(z.object({ teks: text, poin: z.number().int().positive() })).min(1),
});

export const codingSchema = z.object({
  id: text,
  judul: text,
  topik: text,
  waktu: minutes,
  soal: text,
  hint: text,
  smells: text,
  main: text,
  expected: text,
  solusi: z.array(javaFileSchema).min(1),
});

export const refactorSchema = z.object({
  id: text,
  judul: text,
  waktu: minutes,
  smells: z.array(text).min(1),
  petunjuk: text,
  kunci: text,
  orig: z.array(javaFileSchema).min(1),
  before: text,
  after: text.optional(),
  sol: z.array(javaFileSchema).min(1),
});

export const diagramSchema = z.object({
  id: text,
  judul: text,
  jenis: text,
  soal: text,
  mmd: text,
  catatan: text,
});

export const kamusSchema = z.object({
  nama: text,
  kategori: text,
  ciri: text,
  teknik: z.array(text).min(1),
  prinsip: text,
  pembeda: text,
  snippet: text,
});

export const kasusSchema = z.object({
  id: text,
  judul: text,
  kategori: text,
  soal: text,
  kunci: text,
  before: text,
  after: text,
  diagram: text,
  orig: z.array(javaFileSchema).min(1),
  sol: z.array(javaFileSchema).min(1),
});

export const materiSchema = z.object({
  slug: text,
  judul: text,
  menit: z.number().int().positive(),
  md: text,
});

export const rencanaSchema = z.array(
  z.object({
    hari: text,
    isi: text,
    tautan: z.array(z.object({ ke: text, label: text })),
  }),
);

export const ujianSchema = z
  .object({
    durasiMenit: minutes,
    jumlah: z.object({ isian: z.number().int().min(0), coding: z.number().int().min(0), refactor: z.number().int().min(0), diagram: z.number().int().min(0) }),
    bobot: z.object({ isian: z.number().min(0), coding: z.number().min(0), refactor: z.number().min(0), diagram: z.number().min(0) }),
  })
  .refine((u) => Object.values(u.bobot).reduce((a, b) => a + b, 0) === 100, { path: ["bobot"], message: "total bobot harus 100" });

export const bankSchema = z.object({
  pg: z.array(pgSchema).optional(),
  isian: z.array(isianSchema).optional(),
  esai: z.array(esaiSchema).optional(),
  coding: z.array(codingSchema).optional(),
  refactor: z.array(refactorSchema).optional(),
  diagram: z.array(diagramSchema).optional(),
});

export type JavaFile = z.infer<typeof javaFileSchema>;
export type Pg = z.infer<typeof pgSchema>;
export type Isian = z.infer<typeof isianSchema>;
export type Esai = z.infer<typeof esaiSchema>;
export type Coding = z.infer<typeof codingSchema>;
export type Refactor = z.infer<typeof refactorSchema>;
export type Diagram = z.infer<typeof diagramSchema>;
export type Kamus = z.infer<typeof kamusSchema>;
export type Kasus = z.infer<typeof kasusSchema>;
export type Materi = z.infer<typeof materiSchema>;
export type Rencana = z.infer<typeof rencanaSchema>;
export type Ujian = z.infer<typeof ujianSchema>;

/** Isi tiap berkas konten yang dimuat per jenis (nama = nama berkas hasil build). */
export interface ContentMap {
  pg: Pg[];
  isian: Isian[];
  esai: Esai[];
  coding: Coding[];
  refactor: Refactor[];
  diagram: Diagram[];
  kamus: Kamus[];
  kasus: Kasus[];
  materi: Materi[];
}
export type ContentKind = keyof ContentMap;
