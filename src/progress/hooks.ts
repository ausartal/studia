import { useSyncExternalStore } from "react";
import type { Pg } from "../content/schema.ts";
import { progressStore } from "./store.ts";
import type { DoneKind, MarkKind, ProgressFile, SubjectProgress } from "./schema.ts";

export const useProgressFile = (): ProgressFile =>
  useSyncExternalStore(progressStore.subscribe, progressStore.getState);

export function useSubjectProgress(slug: string): SubjectProgress {
  useProgressFile();
  return progressStore.getSubject(slug);
}

/** Aksi progres. Semuanya menulis lewat store sehingga langsung tersimpan di localStorage. */
export const progress = {
  toggleMateri: (slug: string, materi: string) =>
    progressStore.update(slug, (d) => { if (d.materi[materi]) delete d.materi[materi]; else d.materi[materi] = "done"; }),
  setMark: (slug: string, kind: MarkKind, id: string, value: "ok" | "no") =>
    progressStore.update(slug, (d) => { d[kind][id] = value; }),
  clearMarks: (slug: string, kind: MarkKind) => progressStore.update(slug, (d) => { d[kind] = {}; }),
  toggleDone: (slug: string, kind: DoneKind, id: string) =>
    progressStore.update(slug, (d) => { if (d[kind][id]) delete d[kind][id]; else d[kind][id] = true; }),
  setCard: (slug: string, id: string, value: "known" | "again") =>
    progressStore.update(slug, (d) => { d.kartu[id] = value; }),
  recordQuiz: (slug: string, score: number) =>
    progressStore.update(slug, (d) => { d.kuis = { best: Math.max(d.kuis.best, score), plays: d.kuis.plays + 1 }; }),
  recordExam: (slug: string, score: number) =>
    progressStore.update(slug, (d) => { d.ujian = [...d.ujian, { at: new Date().toISOString(), score }].slice(-20); }),
  recordSession: (slug: string, result: { n: number; ok: number; ujian: boolean }, answers: Record<string, "ok" | "no">) =>
    progressStore.update(slug, (d) => {
      d.sesi = [...d.sesi, { at: new Date().toISOString(), ...result }].slice(-20);
      Object.assign(d.pg, answers);
    }),
  togglePlan: (slug: string, index: number) =>
    progressStore.update(slug, (d) => { const k = String(index); if (d.rencana[k]) delete d.rencana[k]; else d.rencana[k] = true; }),
};

export type PgStatus = "ok" | "no" | undefined;
export const pgStatus = (p: SubjectProgress, q: Pg): PgStatus => p.pg[q.id];
