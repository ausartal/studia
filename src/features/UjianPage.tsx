import { useEffect, useMemo, useState } from "react";
import { Async } from "../components/Async.tsx";
import { Code } from "../components/Code.tsx";
import { FileViewer } from "../components/FileViewer.tsx";
import { Markdown } from "../components/Markdown.tsx";
import { Mermaid } from "../components/Mermaid.tsx";
import { PageHeader } from "../components/PageHeader.tsx";
import { useContent } from "../content/loaders.ts";
import type { Ujian } from "../content/schema.ts";
import { progress, useSubjectProgress } from "../progress/hooks.ts";
import { useSubject } from "../subject/context.ts";
import { examVerdict, formatAt, formatClock, pickExam, scoreExam, secondsLeft, type ExamPaper, type ExamPools, type ExamScore } from "./exam.ts";
import { OutputBox } from "./ui.tsx";

type Phase = "run" | "grade" | "done";
const SELF = [0, 25, 50, 75, 100];

function Timer({ startedAt, limit, onEnd }: { startedAt: number; limit: number; onEnd: () => void }) {
  const [left, setLeft] = useState(() => secondsLeft(startedAt, limit));
  useEffect(() => {
    const id = setInterval(() => {
      const s = secondsLeft(startedAt, limit);
      setLeft(s);
      if (s === 0) onEnd();
    }, 1000);
    return () => clearInterval(id);
  }, [startedAt, limit, onEnd]);
  return <p role="timer" className={`font-mono text-[28px] font-bold ${left < 300 ? "text-brick" : ""}`}>{formatClock(left)}</p>;
}

function Sheet({ slug, config, paper, onExit }: { slug: string; config: Ujian; paper: ExamPaper; onExit: () => void }) {
  const [startedAt] = useState(() => Date.now());
  const [phase, setPhase] = useState<Phase>("run");
  const [ans, setAns] = useState<Record<string, string>>({});
  const [self, setSelf] = useState<Record<string, number>>({});
  const [ok, setOk] = useState<Record<string, boolean>>({});
  const [result, setResult] = useState<ExamScore | null>(null);
  const set = (k: string, v: string) => setAns((a) => ({ ...a, [k]: v }));
  const toGrade = useMemo(() => () => { setPhase("grade"); window.scrollTo(0, 0); }, []);
  const { bobot } = config;

  const area = (k: string, label: string, rows = 5) => (
    <div className="mt-3">
      <label className="block text-[13px] font-bold" htmlFor={`ans-${k}`}>{label}</label>
      <textarea id={`ans-${k}`} rows={rows} value={ans[k] ?? ""} onChange={(e) => set(k, e.target.value)} className="mt-1 w-full rounded-lg border-2 border-ink bg-white p-3 font-mono text-[13px]" />
    </div>
  );
  const yours = (k: string) => <pre className="out mt-3">{`Jawabanmu:\n${ans[k]?.trim() || "(kosong)"}`}</pre>;
  const select = (k: string) => (
    <label className="mt-3 flex items-center gap-2 text-[14px] font-bold">Nilai dirimu
      <select value={self[k] ?? 0} onChange={(e) => setSelf((s) => ({ ...s, [k]: Number(e.target.value) }))} className="rounded-lg border-2 border-ink bg-white px-2 py-1">
        {SELF.map((v) => <option key={v} value={v}>{v}%</option>)}
      </select>
    </label>
  );

  function save() {
    const score = scoreExam(bobot, {
      isianOk: paper.isian.filter((_, i) => ok[`i${i}`]).length, isianTotal: paper.isian.length,
      coding: self.c ?? 0, refactor: self.r ?? 0, diagram: self.d ?? 0,
    });
    progress.recordExam(slug, score.total);
    setResult(score); setPhase("done"); window.scrollTo(0, 0);
  }

  if (phase === "done" && result) {
    return (
      <div className="card p-6 text-center">
        <p className="font-display text-[72px] font-extrabold leading-none">{result.total}</p>
        <p className="mt-2 text-[14px] text-muted">isian {result.parts.isian}/{bobot.isian}, coding {result.parts.coding}/{bobot.coding}, refactoring {result.parts.refactor}/{bobot.refactor}, diagram {result.parts.diagram}/{bobot.diagram}</p>
        <p className="mt-3 font-bold">{examVerdict(result.total)}</p>
        <button type="button" className="btn btn-primary mt-5" onClick={onExit}>Ujian baru</button>
      </div>
    );
  }

  const grading = phase === "grade";
  const coding = paper.coding[0], refactor = paper.refactor[0], diagram = paper.diagram[0];
  return (
    <div className="space-y-8">
      <div className="card sticky top-2 z-10 flex flex-wrap items-center gap-4 p-3 px-5 no-print">
        {grading ? <p className="font-bold">Waktu selesai. Cocokkan dengan kunci, lalu nilai dirimu jujur.</p> : <Timer startedAt={startedAt} limit={config.durasiMenit * 60} onEnd={toGrade} />}
        <span className="ml-auto" />
        {grading ? <button type="button" className="btn btn-primary" onClick={save}>Hitung nilai akhir</button> : <button type="button" className="btn btn-primary" onClick={toGrade}>Selesai, lihat kunci</button>}
      </div>

      {paper.isian.length > 0 && (
        <section><h2 className="font-display text-[24px] font-bold">A. Isian ({bobot.isian}%)</h2>
          <div className="mt-3 space-y-3">{paper.isian.map((q, i) => (
            <div key={q.id} className="card p-4">
              <p><b>{i + 1}.</b> {q.q}</p>
              {grading ? (
                <>
                  {yours(`i${i}`)}
                  <p className="mt-2 rounded-lg border-2 border-leaf bg-leaf-soft p-2 text-[14px]"><b>Kunci:</b> {q.a}</p>
                  <label className="mt-2 flex items-center gap-2 text-[14px] font-bold"><input type="checkbox" className="size-4 accent-teal-deep" checked={Boolean(ok[`i${i}`])} onChange={(e) => setOk((o) => ({ ...o, [`i${i}`]: e.target.checked }))} />jawabanku benar</label>
                </>
              ) : area(`i${i}`, "Jawabanmu", 2)}
            </div>))}</div></section>
      )}

      {coding && (
        <section><h2 className="font-display text-[24px] font-bold">B. Ngoding ({bobot.coding}%): {coding.judul}</h2>
          <div className="card mt-3 space-y-3 p-4">
            <Markdown md={coding.soal} />
            <div className="overflow-hidden rounded-xl border-2 border-ink"><Code code={coding.main} label="Main.java" /></div>
            <OutputBox title="Output yang diharapkan" text={coding.expected} />
            {grading ? <>{yours("c")}<FileViewer title="Kunci" files={coding.solusi} />{select("c")}</> : area("c", "Tulis kode", 10)}
          </div></section>
      )}

      {refactor && (
        <section><h2 className="font-display text-[24px] font-bold">C. Refactoring ({bobot.refactor}%): {refactor.judul}</h2>
          <div className="card mt-3 space-y-3 p-4">
            <FileViewer title="Kode awal" files={refactor.orig} />
            <OutputBox title="Output yang harus tetap sama" text={refactor.before} />
            {grading ? <>{yours("r")}<Markdown md={refactor.kunci} /><FileViewer title="Kunci" files={refactor.sol} />{select("r")}</> : area("r", "Masalah, lokasi, alasan, teknik, dan kode hasil refactoring", 10)}
          </div></section>
      )}

      {diagram && (
        <section><h2 className="font-display text-[24px] font-bold">D. Class diagram ({bobot.diagram}%): {diagram.judul}</h2>
          <div className="card mt-3 space-y-3 p-4">
            <Markdown md={diagram.soal} />
            {grading ? <>{yours("d")}<Mermaid code={diagram.mmd} label="Kunci diagram" /><p className="text-[14px] text-muted">{diagram.catatan}</p>{select("d")}</> : area("d", "Tulis diagram (Mermaid) atau deskripsi sketsanya", 8)}
          </div></section>
      )}
    </div>
  );
}

function Intro({ slug, config, pools }: { slug: string; config: Ujian; pools: ExamPools }) {
  const p = useSubjectProgress(slug);
  const [paper, setPaper] = useState<ExamPaper | null>(null);
  const j = config.jumlah;
  if (paper) return <Sheet slug={slug} config={config} paper={paper} onExit={() => setPaper(null)} />;
  return (
    <div className="space-y-6">
      <div className="card p-6">
        <p className="text-[15px] leading-relaxed">
          Soal diacak dari bank: {j.isian} isian, {j.coding} ngoding, {j.refactor} refactoring, {j.diagram} class diagram. Waktu {config.durasiMenit} menit.
          Siapkan kertas atau editor dan tutup materi. Timer berjalan begitu kamu menekan mulai.
        </p>
        <button type="button" className="btn btn-primary mt-4 px-5 py-3 text-[15px]" onClick={() => setPaper(pickExam(pools, j))}>Mulai ujian</button>
      </div>
      {p.ujian.length > 0 && (
        <section aria-labelledby="riwayat"><h2 id="riwayat" className="font-display text-[22px] font-bold">Riwayat nilai</h2>
          <ul className="card mt-3 divide-y-2 divide-dashed divide-line px-4">{p.ujian.slice(-5).reverse().map((e, i) => <li key={i} className="flex py-2 text-[14px]"><span>{formatAt(e.at)}</span><b className="ml-auto">{e.score}</b></li>)}</ul>
        </section>
      )}
    </div>
  );
}

export default function UjianPage() {
  const { subject, entry } = useSubject();
  const isian = useContent(subject.slug, "isian");
  const coding = useContent(subject.slug, "coding");
  const refactor = useContent(subject.slug, "refactor");
  const diagram = useContent(subject.slug, "diagram");
  const config = entry.ujian;
  return (
    <>
      <PageHeader eyebrow="Ujian" title="Simulasi ujian">Latihan dalam kondisi ujian: waktu dibatasi, jawaban ditulis sendiri, lalu dinilai dengan kunci.</PageHeader>
      {!config ? <p className="note">Mata kuliah ini belum punya konfigurasi ujian.</p> : (
        <Async state={isian}>{(i) => <Async state={coding}>{(c) => <Async state={refactor}>{(r) => <Async state={diagram}>{(d) =>
          <Intro slug={subject.slug} config={config} pools={{ isian: i, coding: c, refactor: r, diagram: d }} />}</Async>}</Async>}</Async>}</Async>
      )}
    </>
  );
}
