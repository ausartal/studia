import { useState } from "react";
import { Link } from "react-router";
import { Async } from "../components/Async.tsx";
import { Code } from "../components/Code.tsx";
import { Meter } from "../components/Meter.tsx";
import { PageHeader } from "../components/PageHeader.tsx";
import { useContent } from "../content/loaders.ts";
import type { Kamus } from "../content/schema.ts";
import { subjectUrl } from "../content/subjects.ts";
import { progress } from "../progress/hooks.ts";
import { useSubject } from "../subject/context.ts";
import { buildQuiz, quizVerdict, type QuizItem } from "./quiz.ts";

function Quiz({ slug, kamus }: { slug: string; kamus: Kamus[] }) {
  const [items, setItems] = useState<QuizItem[]>(() => buildQuiz(kamus));
  const [i, setI] = useState(0);
  const [picked, setPicked] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [missed, setMissed] = useState<Kamus[]>([]);
  const [done, setDone] = useState(false);
  const size = items.length;

  function pick(k: number) {
    const it = items[i];
    if (!it || picked !== null) return;
    setPicked(k);
    if (it.options[k] === it.entry) setScore((s) => s + 1); else setMissed((m) => [...m, it.entry]);
  }
  function next() {
    if (i === size - 1) { progress.recordQuiz(slug, score); setDone(true); return; }
    setI(i + 1); setPicked(null);
  }
  function again() { setItems(buildQuiz(kamus)); setI(0); setPicked(null); setScore(0); setMissed([]); setDone(false); }

  if (done) {
    return (
      <div className="card p-6 text-center">
        <p className="font-display text-[64px] font-extrabold leading-none">{score}/{size}</p>
        <p className="mt-2 text-[14.5px] text-muted">{quizVerdict(score, size)}</p>
        {missed.length > 0 && (
          <div className="mt-5 text-left"><b>Yang masih keliru:</b>
            <ul className="mt-2 list-disc space-y-1 pl-5 text-[14.5px]">{missed.map((m) => <li key={m.nama}><b>{m.nama}</b>: {m.pembeda}</li>)}</ul>
          </div>
        )}
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <button type="button" className="btn btn-primary" onClick={again}>Main lagi</button>
          <Link className="btn btn-outline" to={`${subjectUrl(slug)}/kamus`}>Buka kamus</Link>
        </div>
      </div>
    );
  }

  const it = items[i];
  if (!it) return null;
  return (
    <div className="card p-5">
      <div className="flex items-center gap-3"><b>Soal {i + 1} dari {size}</b><span className="ml-auto text-[13px] text-muted">skor {score}</span></div>
      <div className="my-3"><Meter done={i} total={size} tone="teal" /></div>
      <div className="overflow-hidden rounded-xl border-2 border-ink"><Code code={it.entry.snippet} label="Potongan kode" /></div>
      <p className="mt-4 text-[14.5px] font-bold">Istilah apa yang paling cocok?</p>
      <div className="mt-2 grid gap-2.5 sm:grid-cols-2" role="group" aria-label="Pilihan jawaban">
        {it.options.map((o, k) => {
          const right = picked !== null && o === it.entry, wrong = picked === k && o !== it.entry;
          return (
            <button key={o.nama} type="button" disabled={picked !== null} onClick={() => pick(k)}
              className={`flex items-center gap-3 rounded-lg border-2 p-3 text-left text-[14.5px] font-bold ${right ? "border-leaf bg-leaf-soft" : wrong ? "border-brick bg-brick-soft" : "border-ink bg-white hover:bg-teal-soft"}`}>
              <span className="grid size-7 shrink-0 place-items-center rounded-md border-2 border-ink bg-white font-mono text-[12px]">{right ? "✓" : wrong ? "✕" : "ABCD"[k]}</span>{o.nama}
            </button>
          );
        })}
      </div>
      {picked !== null && (
        <div role="status" className="mt-4 rounded-lg border-2 border-ink bg-teal-soft p-3 text-[14.5px]">
          <b>{it.options[picked] === it.entry ? "Benar." : `Kurang tepat. Jawabannya ${it.entry.nama}.`}</b> {it.entry.ciri}
          <p className="mt-1 text-[13.5px] text-muted">Teknik: {it.entry.teknik.join(", ")}</p>
          <button type="button" className="btn btn-primary mt-3" onClick={next} autoFocus>{i === size - 1 ? "Lihat hasil" : "Soal berikutnya"}</button>
        </div>
      )}
    </div>
  );
}

export default function KuisPage() {
  const { subject } = useSubject();
  const state = useContent(subject.slug, "kamus");
  return (
    <>
      <PageHeader eyebrow="Belajar" title="Kuis tebak">Sepuluh potongan kode, satu istilah tiap soal. Kuncinya melihat polanya, bukan menghafal nama.</PageHeader>
      <Async state={state}>{(k) => <Quiz slug={subject.slug} kamus={k} />}</Async>
    </>
  );
}
