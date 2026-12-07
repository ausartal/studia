import { z } from "zod";

const mark = z.enum(["ok", "no"]);
const done = z.literal(true);

export const subjectProgressSchema = z.object({
  materi: z.record(z.string(), z.literal("done")).default({}),
  pg: z.record(z.string(), mark).default({}),
  isian: z.record(z.string(), mark).default({}),
  esai: z.record(z.string(), mark).default({}),
  coding: z.record(z.string(), done).default({}),
  refactor: z.record(z.string(), done).default({}),
  diagram: z.record(z.string(), done).default({}),
  kasus: z.record(z.string(), done).default({}),
  kartu: z.record(z.string(), z.enum(["known", "again"])).default({}),
  kuis: z.object({ best: z.number().int().min(0), plays: z.number().int().min(0) }).default({ best: 0, plays: 0 }),
  ujian: z.array(z.object({ at: z.string(), score: z.number() })).default([]),
  sesi: z.array(z.object({ at: z.string(), n: z.number(), ok: z.number(), ujian: z.boolean() })).default([]),
  rencana: z.record(z.string(), done).default({}),
});

export const progressFileSchema = z.object({
  version: z.literal(1),
  subjects: z.record(z.string(), subjectProgressSchema),
});

export type SubjectProgress = z.infer<typeof subjectProgressSchema>;
export type ProgressFile = z.infer<typeof progressFileSchema>;
export type MarkKind = "pg" | "isian" | "esai";
export type DoneKind = "coding" | "refactor" | "diagram" | "kasus";

export const PROGRESS_KEY = "studia:progress:v1";
export const LEGACY_KEY = "cc_belajar_v1";
