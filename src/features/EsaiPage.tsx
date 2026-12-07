import { useState } from "react";
import { Async } from "../components/Async.tsx";
import { Markdown } from "../components/Markdown.tsx";
import { PageHeader } from "../components/PageHeader.tsx";
import { useContent } from "../content/loaders.ts";
import type { Esai } from "../content/schema.ts";
import { pct } from "../lib/random.ts";
import { progress, useSubjectProgress } from "../progress/hooks.ts";
import { useSubject } from "../subject/context.ts";
import { ExerciseCard, Segmented, TopicChips } from "./ui.tsx";

const LEVELS = ["", "mudah", "menengah", "susah"];
type LevelFilter = "0" | "1" | "2" | "3";

function Rubric({ slug, item, mark }: { slug: string; item: Esai; mark: "ok" | "no" | undefined }) {
  const [got, setGot] = useState<Set<number>>(new Set());
  const total = item.rubrik.reduce((s, r) => s + r.poin, 0);
  const score = item.rubrik.reduce((s, r, i) => s + (got.has(i) ? r.poin : 0), 0);
  const toggle = (i: number) => setGot((g) => { const n = new Set(g); if (n.has(i)) n.delete(i); else n.add(i); return n; });
  return (
    <div className="space-y-3">
      <h3 className="eyebrow">Nilai jawabanmu sendiri</h3>
      <p className="text-[13.5px] text-muted">Centang tiap butir yang sudah ada di jawabanmu. Jangan menebak: butir yang hanya setengah benar tidak dicentang.</p>
      <ul className="space-y-1.5">
        {item.rubrik.map((r, i) => (
          <li key={i}>
            <label className="flex cursor-pointer items-start gap-2.5 text-[14.5px]">
              <input type="checkbox" className="mt-1 size-4 accent-teal-deep" checked={got.has(i)} onChange={() => toggle(i)} />
              <span className="flex-1">{r.teks}</span>
              <span className="font-mono text-[12px] text-muted">{r.poin}</span>
            </label>
          </li>
        ))}
      </ul>
      <p className="font-mono text-[13px]" role="status">Skor: <b>{score}/{total}</b> ({pct(score, total)}%)</p>
      <div className="flex flex-wrap gap-2">
        <button type="button" aria-pressed={mark === "ok"} className="btn btn-outline !border-leaf !text-leaf" onClick={() => progress.setMark(slug, "esai", item.id, "ok")}>Sudah menguasai</button>
        <button type="button" aria-pressed={mark === "no"} className="btn btn-danger" onClick={() => progress.setMark(slug, "esai", item.id, "no")}>Perlu diulang</button>
      </div>
    </div>
  );
}

export default function EsaiPage() {
  const { subject } = useSubject();
  const p = useSubjectProgress(subject.slug);
  const state = useContent(subject.slug, "esai");
  const [topic, setTopic] = useState("Semua");
  const [level, setLevel] = useState<LevelFilter>("0");
  const [jenis, setJenis] = useState("Semua");
  return (
    <>
      <PageHeader eyebrow="Latihan" title="Esai">Tulis jawabanmu di kertas dulu. Setelah itu buka kunci, lalu nilai dirimu lewat rubrik. Kunci hanya contoh jawaban, bukan satu-satunya yang benar.</PageHeader>
      <Async state={state}>
        {(items) => {
          const topics = [...new Set(items.map((q) => q.topik))];
          const jenisList = [...new Set(items.map((q) => q.jenis))];
          const ok = Object.values(p.esai).filter((v) => v === "ok").length;
          const no = Object.values(p.esai).filter((v) => v === "no").length;
          const shown = items.filter((q) => (topic === "Semua" || q.topik === topic) && (level === "0" || q.level === Number(level)) && (jenis === "Semua" || q.jenis === jenis));
          return (
            <div className="space-y-5">
              <TopicChips topics={topics} value={topic} onChange={setTopic} />
              <div className="flex flex-wrap items-center gap-4">
                <Segmented<LevelFilter> label="Tingkat" value={level} onChange={setLevel}
                  options={[{ value: "0", label: "Semua tingkat" }, { value: "1", label: "Mudah" }, { value: "2", label: "Menengah" }, { value: "3", label: "Susah" }]} />
                <label className="flex items-center gap-2 text-[13.5px]">
                  <span className="font-bold">Jenis</span>
                  <select className="rounded-lg border-2 border-ink bg-white px-2 py-1.5 text-[13.5px]" value={jenis} onChange={(e) => setJenis(e.target.value)}>
                    {["Semua", ...jenisList].map((j) => <option key={j} value={j}>{j}</option>)}
                  </select>
                </label>
              </div>
              <p className="font-mono text-[12.5px] text-muted">Dikuasai {ok} · Perlu diulang {no} · Belum {items.length - ok - no} · Ditampilkan {shown.length} dari {items.length}</p>
              {shown.length === 0 && <p className="card p-5 text-muted">Tidak ada soal yang cocok dengan filter ini.</p>}
              {shown.map((q) => (
                <ExerciseCard key={q.id} id={q.id} tone={p.esai[q.id]} revealLabel="Lihat kunci dan rubrik"
                  meta={<><span className="chip">{q.topik}</span><span className="chip">{q.jenis}</span><span className="font-mono text-[12px] text-muted">{LEVELS[q.level]} · sekitar {q.waktu} menit</span></>}
                  answer={
                    <>
                      <div><h3 className="eyebrow mb-2">Contoh jawaban</h3><Markdown md={q.kunci} /></div>
                      <Rubric slug={subject.slug} item={q} mark={p.esai[q.id]} />
                    </>
                  }>
                  <Markdown md={q.soal} />
                </ExerciseCard>
              ))}
            </div>
          );
        }}
      </Async>
    </>
  );
}
