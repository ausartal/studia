import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useSearchParams } from "react-router";
import { Async } from "../components/Async.tsx";
import { Markdown } from "../components/Markdown.tsx";
import { Meter } from "../components/Meter.tsx";
import { PageHeader } from "../components/PageHeader.tsx";
import { useContent } from "../content/loaders.ts";
import type { Pg } from "../content/schema.ts";
import { pct } from "../lib/random.ts";
import { progress, useSubjectProgress } from "../progress/hooks.ts";
import { useSubject } from "../subject/context.ts";
import { formatAt } from "./exam.ts";
import { pickQuestions, poolOf, POOLS, scoreSession, topicSummaries, verdict, type McOptions, type Pool } from "./mc.ts";
import { Segmented } from "./ui.tsx";

type Phase = "setup" | "run" | "result";
const LETTERS = "ABCDEF";

interface RunProps { slug: string; pg: Pg[]; ids: string[]; feedback: boolean; onDone: (picks: Record<string, number>) => void; onQuit: () => void }

function Run({ slug, pg, ids, feedback, onDone, onQuit }: RunProps) {
  const byId = useMemo(() => Object.fromEntries(pg.map((q) => [q.id, q])) as Record<string, Pg>, [pg]);
  const [i, setI] = useState(0);
  const [picks, setPicks] = useState<Record<string, number>>({});
  const nextRef = useRef<HTMLButtonElement>(null);
  const q = byId[ids[i] ?? ""];
  const last = i === ids.length - 1;

  const pick = useCallback((k: number) => {
    if (!q || q.opts[k] === undefined) return;
    if (feedback && picks[q.id] !== undefined) return;
    setPicks((p) => ({ ...p, [q.id]: k }));
    if (feedback) progress.setMark(slug, "pg", q.id, k === q.ans ? "ok" : "no");
  }, [q, feedback, picks, slug]);

  const advance = useCallback(() => (last ? onDone(picks) : setI((x) => x + 1)), [last, onDone, picks]);

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.ctrlKey || e.metaKey || e.altKey) return;
      const t = e.target as HTMLElement;
      if (t.tagName === "INPUT" || t.tagName === "TEXTAREA") return;
      const digit = /^[1-6]$/.test(e.key) ? Number(e.key) - 1 : "abcdef".indexOf(e.key.toLowerCase());
      if (e.key.length === 1 && digit >= 0) pick(digit);
      else if (e.key === "ArrowLeft") setI((x) => Math.max(0, x - 1));
      else if (e.key === "ArrowRight" && picks[q?.id ?? ""] !== undefined) advance();
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [pick, advance, picks, q]);

  useEffect(() => { if (feedback && q && picks[q.id] !== undefined) nextRef.current?.focus({ preventScroll: true }); }, [feedback, q, picks]);
  if (!q) return null;
  const p = picks[q.id];
  const shown = feedback && p !== undefined;

  return (
    <div>
      <div className="mb-4 flex flex-wrap items-center gap-3">
        <button type="button" className="btn btn-outline" onClick={onQuit}>Keluar</button>
        <b>Soal {i + 1} dari {ids.length}</b>
        <span className="chip">{q.topik}</span>
        <span className="ml-auto text-[13px] text-muted">{feedback ? "Mode latihan" : "Mode ujian"}</span>
      </div>
      <div className="mb-4"><Meter done={i + 1} total={ids.length} tone="teal" /></div>
      <div className="card p-5">
        <Markdown md={q.q} />
        <div className="mt-5 grid gap-2.5" role="group" aria-label="Pilihan jawaban">
          {q.opts.map((o, k) => {
            const right = shown && k === q.ans, wrong = shown && k === p && k !== q.ans, sel = !feedback && k === p;
            return (
              <button key={k} type="button" disabled={shown} aria-pressed={k === p} onClick={() => pick(k)}
                className={`flex items-start gap-3 rounded-lg border-2 p-3 text-left text-[15px] ${right ? "border-leaf bg-leaf-soft" : wrong ? "border-brick bg-brick-soft" : sel ? "border-teal-deep bg-teal-soft" : "border-ink bg-white hover:bg-teal-soft"}`}>
                <span className="grid size-7 shrink-0 place-items-center rounded-md border-2 border-ink bg-white font-mono text-[12px] font-bold">{right ? "✓" : wrong ? "✕" : LETTERS[k]}</span>
                <Markdown inline md={o} />
              </button>
            );
          })}
        </div>
        {shown && (
          <div role="status" className={`mt-4 rounded-lg border-2 p-3 text-[14.5px] ${p === q.ans ? "border-leaf bg-leaf-soft" : "border-brick bg-brick-soft"}`}>
            <b>{p === q.ans ? "Benar. " : `Kurang tepat. Jawaban yang benar: ${LETTERS[q.ans]}. `}</b>
            <Markdown inline md={q.e} />
          </div>
        )}
      </div>
      <div className="mt-4 flex items-center justify-between gap-3">
        <button type="button" className="btn btn-outline" disabled={i === 0} onClick={() => setI(i - 1)}>Sebelumnya</button>
        <button ref={nextRef} type="button" className={`btn ${p !== undefined || last ? "btn-primary" : "btn-outline"}`} onClick={advance}>
          {last ? "Selesai" : p !== undefined ? "Berikutnya" : "Lewati"}
        </button>
      </div>
      <p className="mt-4 text-[12.5px] text-muted">Tombol 1 sampai 4 atau A sampai D memilih jawaban, panah kiri kembali, panah kanan lanjut.</p>
    </div>
  );
}

function Result({ pg, ids, picks, onRetry, onNew }: { pg: Pg[]; ids: string[]; picks: Record<string, number>; onRetry: (ids: string[]) => void; onNew: () => void }) {
  const byId = useMemo(() => Object.fromEntries(pg.map((q) => [q.id, q])) as Record<string, Pg>, [pg]);
  const s = scoreSession(ids, byId, picks);
  return (
    <div className="space-y-5">
      <div className="card p-6 text-center">
        <p className="font-display text-[64px] font-extrabold leading-none">{s.ok}<span className="text-[32px] text-muted">/{s.n}</span></p>
        <p className="mt-2 font-bold">{s.percent}% benar{s.skipped ? `, ${s.skipped} dilewati` : ""}</p>
        <p className="mx-auto mt-1 max-w-md text-[14.5px] text-muted">{verdict(s.percent)}</p>
        <div className="mt-5 flex flex-wrap justify-center gap-3">
          {s.wrong.length > 0 && <button type="button" className="btn btn-primary" onClick={() => onRetry(s.wrong.map((q) => q.id))}>Ulangi {s.wrong.length} soal yang salah</button>}
          <button type="button" className={`btn ${s.wrong.length ? "btn-outline" : "btn-primary"}`} onClick={onNew}>Sesi baru</button>
        </div>
      </div>
      <section className="card p-5" aria-labelledby="per-topik">
        <h2 id="per-topik" className="font-display text-[20px] font-bold">Per topik</h2>
        <ul className="mt-3 space-y-2">
          {s.byTopic.map((t) => (
            <li key={t.topik} className="grid grid-cols-[1fr_2fr_auto] items-center gap-3 text-[13.5px]">
              <span className="font-bold">{t.topik}</span><Meter done={t.ok} total={t.n} /><span className="font-mono text-[12px]">{t.ok}/{t.n}</span>
            </li>
          ))}
        </ul>
      </section>
      {s.wrong.length > 0 && (
        <section aria-labelledby="tinjau">
          <h2 id="tinjau" className="font-display text-[22px] font-bold">Tinjau soal yang salah</h2>
          <div className="mt-3 space-y-3">
            {s.wrong.map((q) => {
              const p = picks[q.id];
              return (
                <details key={q.id} className="card p-4">
                  <summary className="cursor-pointer font-bold">{q.id} · {q.topik}</summary>
                  <div className="mt-3 space-y-2 text-[14.5px]">
                    <Markdown md={q.q} />
                    <p><b>Jawabanmu:</b> {p === undefined ? "dilewati" : `${LETTERS[p]}. ${q.opts[p]}`}</p>
                    <p><b>Jawaban benar:</b> {LETTERS[q.ans]}. {q.opts[q.ans]}</p>
                    <div className="rounded-lg border-2 border-leaf bg-leaf-soft p-3"><Markdown inline md={q.e} /></div>
                  </div>
                </details>
              );
            })}
          </div>
        </section>
      )}
    </div>
  );
}

function Session({ slug, pg }: { slug: string; pg: Pg[] }) {
  const [params] = useSearchParams();
  const p = useSubjectProgress(slug);
  const [phase, setPhase] = useState<Phase>("setup");
  const [opts, setOpts] = useState<McOptions>(() => ({ topics: params.get("topik") ? [params.get("topik") as string] : [], pool: "prio", n: 10 }));
  const [feedback, setFeedback] = useState(true);
  const [ids, setIds] = useState<string[]>([]);
  const [picks, setPicks] = useState<Record<string, number>>({});
  const [runKey, setRunKey] = useState(0);
  const autoStarted = useRef(false);

  const start = useCallback((list: string[]) => {
    if (!list.length) return;
    setIds(list); setPicks({}); setRunKey((k) => k + 1); setPhase("run");
  }, []);

  useEffect(() => {
    const quick = Number(params.get("mulai"));
    if (quick > 0 && !autoStarted.current) {
      autoStarted.current = true;
      start(pickQuestions(pg, p.pg, { topics: [], pool: "prio", n: quick }));
    }
  }, [params, pg, p.pg, start]);

  const finish = useCallback((final: Record<string, number>) => {
    const byId = Object.fromEntries(pg.map((q) => [q.id, q])) as Record<string, Pg>;
    const s = scoreSession(ids, byId, final);
    const marks: Record<string, "ok" | "no"> = {};
    if (!feedback) for (const id of ids) { const q = byId[id]; const a = final[id]; if (q && a !== undefined) marks[id] = a === q.ans ? "ok" : "no"; }
    progress.recordSession(slug, { n: s.n, ok: s.ok, ujian: !feedback }, marks);
    setPicks(final); setPhase("result");
  }, [pg, ids, feedback, slug]);

  const summaries = topicSummaries(pg, p.pg);
  const totals = { ok: Object.values(p.pg).filter((v) => v === "ok").length, no: Object.values(p.pg).filter((v) => v === "no").length };
  const avail = poolOf(pg, p.pg, opts).length;
  const want = opts.n === "all" ? avail : Math.min(opts.n, avail);
  const hasLevels = pg.some((q) => q.level !== undefined);
  const levelValue = opts.levels?.length === 1 ? String(opts.levels[0]) : "0";
  const toggleTopic = (t: string) => setOpts((o) => ({ ...o, topics: t === "Semua" ? [] : o.topics.includes(t) ? o.topics.filter((x) => x !== t) : [...o.topics, t] }));

  if (phase === "run") return <Run key={runKey} slug={slug} pg={pg} ids={ids} feedback={feedback} onDone={finish} onQuit={() => setPhase("setup")} />;
  if (phase === "result") return <Result pg={pg} ids={ids} picks={picks} onRetry={start} onNew={() => setPhase("setup")} />;

  return (
    <div className="space-y-7">
      <section className="card p-5" aria-label="Ringkasan">
        <dl className="grid grid-cols-2 gap-4 text-center sm:grid-cols-4">
          {[["benar", totals.ok], ["salah", totals.no], ["belum dijawab", pg.length - totals.ok - totals.no], ["total soal", pg.length]].map(([l, v]) => (
            <div key={l}><dd className="font-display text-[30px] font-extrabold leading-none">{v}</dd><dt className="mt-1 text-[12.5px] text-muted">{l}</dt></div>
          ))}
        </dl>
        <div className="mt-4"><Meter done={totals.ok} total={pg.length} /></div>
      </section>

      <fieldset>
        <legend className="font-display text-[20px] font-bold">1. Topik</legend>
        <div className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {[{ topik: "Semua", total: pg.length, ok: totals.ok, no: totals.no }, ...summaries].map((t) => {
            const on = t.topik === "Semua" ? opts.topics.length === 0 : opts.topics.includes(t.topik);
            return (
              <button key={t.topik} type="button" aria-pressed={on} onClick={() => toggleTopic(t.topik)}
                className={`rounded-xl border-2 border-ink p-3 text-left ${on ? "bg-teal-soft shadow-[3px_3px_0_var(--color-teal)]" : "bg-white hover:bg-teal-soft/60"}`}>
                <b className="block text-[14.5px]">{t.topik === "Semua" ? "Semua topik" : t.topik}</b>
                <span className="font-mono text-[12px] text-muted">{t.ok}/{t.total} benar ({pct(t.ok, t.total)}%)</span>
              </button>
            );
          })}
        </div>
      </fieldset>

      {hasLevels && (
        <section>
          <h2 className="font-display text-[20px] font-bold">Tingkat kesulitan</h2>
          <div className="mt-3"><Segmented<string> label="Tingkat kesulitan" value={levelValue} onChange={(v) => setOpts((o) => ({ ...o, levels: v === "0" ? [] : [Number(v)] }))}
            options={[{ value: "0", label: "Semua" }, { value: "1", label: "Mudah" }, { value: "2", label: "Menengah" }, { value: "3", label: "Susah" }]} /></div>
        </section>
      )}

      <section>
        <h2 className="font-display text-[20px] font-bold">2. Soal yang diambil</h2>
        <div className="mt-3"><Segmented<Pool> label="Soal yang diambil" value={opts.pool} onChange={(pool) => setOpts((o) => ({ ...o, pool }))} options={POOLS.map((x) => ({ value: x.id, label: x.label }))} /></div>
        <p className="mt-2 text-[13.5px] text-muted">{POOLS.find((x) => x.id === opts.pool)?.hint}</p>
      </section>

      <section>
        <h2 className="font-display text-[20px] font-bold">3. Jumlah soal</h2>
        <div className="mt-3"><Segmented<string> label="Jumlah soal" value={String(opts.n)} onChange={(v) => setOpts((o) => ({ ...o, n: v === "all" ? "all" : Number(v) }))}
          options={[{ value: "10", label: "10" }, { value: "20", label: "20" }, { value: "40", label: "40" }, { value: "all", label: "Semua" }]} /></div>
      </section>

      <section>
        <h2 className="font-display text-[20px] font-bold">4. Cara latihan</h2>
        <div className="mt-3"><Segmented<string> label="Cara latihan" value={feedback ? "latihan" : "ujian"} onChange={(v) => setFeedback(v === "latihan")} options={[{ value: "latihan", label: "Latihan" }, { value: "ujian", label: "Ujian" }]} /></div>
        <p className="mt-2 text-[13.5px] text-muted">{feedback ? "Pembahasan muncul langsung setelah kamu menjawab." : "Pembahasan baru muncul setelah semua soal selesai, seperti ujian sungguhan."}</p>
      </section>

      <div className="flex flex-wrap items-center gap-4">
        <button type="button" className="btn btn-primary px-5 py-3 text-[15px]" disabled={!want} onClick={() => start(pickQuestions(pg, p.pg, opts))}>Mulai {want} soal</button>
        <span className="text-[13.5px] text-muted">{avail ? `${avail} soal cocok dengan pilihanmu` : "Tidak ada soal yang cocok. Ubah topik atau jenis soal."}</span>
      </div>

      {p.sesi.length > 0 && (
        <section aria-labelledby="sesi-judul">
          <h2 id="sesi-judul" className="font-display text-[20px] font-bold">Sesi terakhir</h2>
          <ul className="card mt-3 divide-y-2 divide-dashed divide-line px-4">
            {p.sesi.slice(-4).reverse().map((s, k) => (
              <li key={k} className="flex items-center gap-3 py-2 text-[14px]"><span>{formatAt(s.at)}</span><span className="chip">{s.ujian ? "Ujian" : "Latihan"}</span><b className="ml-auto">{s.ok}/{s.n}</b></li>
            ))}
          </ul>
        </section>
      )}
    </div>
  );
}

export default function PgPage() {
  const { subject } = useSubject();
  const state = useContent(subject.slug, "pg");
  return (
    <>
      <PageHeader eyebrow="Latihan" title="Pilihan ganda">Atur topik dan jumlah soal, lalu mulai. Soal yang salah akan muncul lagi lebih dulu.</PageHeader>
      <Async state={state}>{(pg) => <Session slug={subject.slug} pg={pg} />}</Async>
    </>
  );
}
