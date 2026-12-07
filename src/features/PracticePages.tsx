import { useState } from "react";
import { Link } from "react-router";
import { Async } from "../components/Async.tsx";
import { FileViewer } from "../components/FileViewer.tsx";
import { Code } from "../components/Code.tsx";
import { Markdown } from "../components/Markdown.tsx";
import { Mermaid } from "../components/Mermaid.tsx";
import { PageHeader } from "../components/PageHeader.tsx";
import { useContent } from "../content/loaders.ts";
import { progress, useSubjectProgress } from "../progress/hooks.ts";
import { useSubject } from "../subject/context.ts";
import { DoneToggle, ExerciseCard, OutputBox, TopicChips } from "./ui.tsx";

const LEVEL = ["", "hafalan", "pemahaman", "penerapan"];

export function IsianPage() {
  const { subject } = useSubject();
  const p = useSubjectProgress(subject.slug);
  const state = useContent(subject.slug, "isian");
  const [topic, setTopic] = useState("Semua");
  return (
    <>
      <PageHeader eyebrow="Latihan" title="Isian">Jawab dulu di kepala atau di kertas, baru buka kunci, lalu nilai dirimu jujur.</PageHeader>
      <Async state={state}>
        {(items) => {
          const topics = [...new Set(items.map((q) => q.topik))];
          const ok = Object.values(p.isian).filter((v) => v === "ok").length;
          const no = Object.values(p.isian).filter((v) => v === "no").length;
          return (
            <div className="space-y-5">
              <TopicChips topics={topics} value={topic} onChange={setTopic} />
              <p className="font-mono text-[12.5px] text-muted">Benar {ok} · Salah {no} · Belum {items.length - ok - no} (semua topik)</p>
              {items.filter((q) => topic === "Semua" || q.topik === topic).map((q) => (
                <ExerciseCard key={q.id} id={q.id} tone={p.isian[q.id]} revealLabel="Lihat jawaban"
                  meta={<><span className="chip">{q.topik}</span><span className="font-mono text-[12px] text-muted">{LEVEL[q.level]}</span></>}
                  answer={
                    <>
                      <p><b>Jawaban:</b> {q.a}</p>
                      <p className="text-[14px] text-muted">{q.e}</p>
                      <div className="flex gap-2">
                        <button type="button" className="btn btn-outline !border-leaf !text-leaf" onClick={() => progress.setMark(subject.slug, "isian", q.id, "ok")}>Tadi benar</button>
                        <button type="button" className="btn btn-danger" onClick={() => progress.setMark(subject.slug, "isian", q.id, "no")}>Tadi salah</button>
                      </div>
                    </>
                  }>
                  <p className="text-[15.5px]">{q.q}</p>
                </ExerciseCard>
              ))}
            </div>
          );
        }}
      </Async>
    </>
  );
}

export function CodingPage() {
  const { subject } = useSubject();
  const p = useSubjectProgress(subject.slug);
  const state = useContent(subject.slug, "coding");
  return (
    <>
      <PageHeader eyebrow="Latihan" title="Ngoding">Tulis solusinya sendiri dulu. Kuncinya baru terbuka setelah kamu menekan tombolnya.</PageHeader>
      <Async state={state}>
        {(items) => (
          <div className="space-y-6">
            {items.map((c) => (
              <ExerciseCard key={c.id} id={c.id} title={c.judul} revealLabel="Tampilkan kunci"
                meta={<><span className="chip">{c.waktu} menit</span><span className="font-mono text-[12px] text-muted">{c.topik}</span></>}
                actions={<DoneToggle slug={subject.slug} kind="coding" id={c.id} done={Boolean(p.coding[c.id])} />}
                answer={
                  <>
                    <p className="text-[14px]"><b>Petunjuk:</b> {c.hint}</p>
                    <FileViewer title={`Solusi ${c.id}`} files={c.solusi} />
                    <p className="text-[13.5px] text-muted">{c.smells}</p>
                  </>
                }>
                <Markdown md={c.soal} />
                <h3 className="eyebrow mb-2 mt-4">Main.java</h3>
                <div className="overflow-hidden rounded-xl border-2 border-ink"><Code code={c.main} label="Main.java" /></div>
                <div className="mt-4"><OutputBox title="Output yang diharapkan" text={c.expected} /></div>
                <label className="mt-4 block text-[13px] font-bold" htmlFor={`jawab-${c.id}`}>Coretan jawabanmu (tidak disimpan)</label>
                <textarea id={`jawab-${c.id}`} spellCheck={false} rows={6} className="mt-1 w-full rounded-lg border-2 border-ink bg-white p-3 font-mono text-[13px]" placeholder="Tulis kode di sini" />
              </ExerciseCard>
            ))}
          </div>
        )}
      </Async>
    </>
  );
}

export function RefactorPage() {
  const { subject } = useSubject();
  const p = useSubjectProgress(subject.slug);
  const state = useContent(subject.slug, "refactor");
  return (
    <>
      <PageHeader eyebrow="Latihan" title="Refactoring">Temukan masalahnya, pilih teknik, lalu tulis ulang kodenya. Outputnya harus tetap sama persis.</PageHeader>
      <Async state={state}>
        {(items) => (
          <div className="space-y-6">
            {items.map((r) => {
              const same = r.after !== undefined && r.after.trim() === r.before.trim();
              return (
                <ExerciseCard key={r.id} id={r.id} title={r.judul} revealLabel="Tampilkan kunci"
                  meta={<span className="chip">{r.waktu} menit</span>}
                  actions={<DoneToggle slug={subject.slug} kind="refactor" id={r.id} done={Boolean(p.refactor[r.id])} />}
                  answer={
                    <>
                      <p className="flex flex-wrap items-center gap-1.5"><b>Masalah:</b> {r.smells.map((s) => <span key={s} className="chip">{s}</span>)}</p>
                      <p className="text-[14px]"><b>Petunjuk:</b> {r.petunjuk}</p>
                      <Markdown md={r.kunci} />
                      <h3 className="eyebrow">Kode hasil refactoring</h3>
                      <FileViewer title={`Hasil ${r.id}`} files={r.sol} />
                      {r.after !== undefined && (
                        <div className="grid gap-3 sm:grid-cols-2">
                          <OutputBox title="Output sebelum" text={r.before} />
                          <OutputBox title="Output sesudah" text={r.after} />
                        </div>
                      )}
                      {same && <p className="inline-flex items-center gap-2 rounded-lg border-2 border-leaf bg-leaf-soft px-3 py-1.5 text-[13.5px] font-bold text-leaf">✓ Output sama: perilaku program tidak berubah</p>}
                    </>
                  }>
                  <FileViewer title={`Kode awal ${r.id}`} files={r.orig} />
                  <div className="mt-4"><OutputBox title="Output yang harus tetap sama" text={r.before} /></div>
                  <label className="mt-4 block text-[13px] font-bold" htmlFor={`rencana-${r.id}`}>Daftar masalah dan rencanamu (tidak disimpan)</label>
                  <textarea id={`rencana-${r.id}`} rows={5} className="mt-1 w-full rounded-lg border-2 border-ink bg-white p-3 text-[14px]" />
                </ExerciseCard>
              );
            })}
          </div>
        )}
      </Async>
    </>
  );
}

export function DiagramExercisePage() {
  const { subject } = useSubject();
  const p = useSubjectProgress(subject.slug);
  const state = useContent(subject.slug, "diagram");
  return (
    <>
      <PageHeader eyebrow="Latihan" title="Class diagram">Gambar dulu di kertas, lalu cocokkan dengan jawaban. Mau mencoba ngetik sintaksnya? Pakai playground.</PageHeader>
      <Async state={state}>
        {(items) => (
          <div className="space-y-6">
            {items.map((d) => (
              <ExerciseCard key={d.id} id={d.id} title={d.judul} revealLabel="Lihat jawaban"
                meta={<span className="chip">{d.jenis}</span>}
                actions={<>
                  {subject.features.includes("alat-diagram") && <Link to={`/${subject.path}/alat/diagram`} className="btn btn-outline">Coba di playground</Link>}
                  <DoneToggle slug={subject.slug} kind="diagram" id={d.id} done={Boolean(p.diagram[d.id])} />
                </>}
                answer={
                  <>
                    <Mermaid code={d.mmd} label={`Jawaban ${d.id}`} />
                    <Code code={d.mmd} lang="plaintext" label="Kode Mermaid" />
                    <p className="text-[14px]"><b>Catatan:</b> {d.catatan}</p>
                  </>
                }>
                <Markdown md={d.soal} />
              </ExerciseCard>
            ))}
          </div>
        )}
      </Async>
    </>
  );
}
