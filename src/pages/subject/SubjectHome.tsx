import { Link } from "react-router";
import { Meter } from "../../components/Meter.tsx";
import { Ring } from "../../components/Ring.tsx";
import { useContent } from "../../content/loaders.ts";
import type { Pg } from "../../content/schema.ts";
import { pct } from "../../lib/random.ts";
import { subjectTally } from "../../progress/model.ts";
import { progress, useSubjectProgress } from "../../progress/hooks.ts";
import type { SubjectProgress } from "../../progress/schema.ts";
import { navCount, navFor } from "../../subject/nav.ts";
import { useSubject } from "../../subject/context.ts";

function MasteryMap({ pg, p, base }: { pg: Pg[]; p: SubjectProgress; base: string }) {
  const topics = [...new Set(pg.map((q) => q.topik))];
  return (
    <section className="card p-5" aria-labelledby="peta-judul">
      <div className="flex flex-wrap items-baseline gap-x-4">
        <h2 id="peta-judul" className="font-display text-[22px] font-bold">Peta penguasaan</h2>
        <p className="text-[13px] text-muted">Satu kotak satu soal pilihan ganda: hijau benar, merah salah, kosong belum dijawab.</p>
      </div>
      <div className="mt-4 space-y-2">
        {topics.map((t) => {
          const qs = pg.filter((q) => q.topik === t);
          const ok = qs.filter((q) => p.pg[q.id] === "ok").length;
          return (
            <Link key={t} to={`${base}/latihan/pg?topik=${encodeURIComponent(t)}`} className="flex items-center gap-3 no-underline hover:bg-teal-soft">
              <span className="w-28 shrink-0 text-[13px] font-bold sm:w-40">{t}</span>
              <span className="flex flex-1 flex-wrap gap-[3px]" aria-hidden="true">
                {qs.map((q) => (
                  <i key={q.id} className={`size-2.5 rounded-[2px] border border-ink/40 ${p.pg[q.id] === "ok" ? "bg-leaf" : p.pg[q.id] === "no" ? "bg-brick" : "bg-white"}`} />
                ))}
              </span>
              <span className="font-mono text-[12px] text-muted">{ok}/{qs.length}</span>
            </Link>
          );
        })}
      </div>
    </section>
  );
}

export default function SubjectHome() {
  const { subject, entry } = useSubject();
  const p = useSubjectProgress(subject.slug);
  const pgState = useContent(subject.slug, "pg");
  const base = `/${subject.slug}`;
  const has = (f: string) => subject.features.includes(f as never);
  const tally = subjectTally(p, entry);
  const pgTotal = entry.stats.soalPerJenis.pg;
  const pgOk = Object.values(p.pg).filter((v) => v === "ok").length;
  const lastExam = p.ujian[p.ujian.length - 1];

  const tiles = navFor(subject)
    .map((it) => ({ it, c: navCount(it.feature, p, entry) }))
    .filter((t): t is { it: typeof t.it; c: { done: number; total: number } } => t.c !== null && t.c.total > 0);

  return (
    <div className="space-y-8">
      <header>
        <p className="eyebrow">{subject.title}</p>
        <h1 className="mt-3 font-display text-[34px] font-extrabold leading-[1.1] tracking-tight sm:text-[42px]">Mulai dari mana saja.</h1>
        <p className="mt-3 max-w-2xl text-[15.5px] leading-relaxed text-muted">{subject.tagline}</p>
      </header>

      <section className="card flex flex-wrap items-center gap-6 p-6" aria-labelledby="hari-ini">
        <Ring percent={tally.percent} label={`${tally.percent} persen isi mata kuliah selesai`} />
        <div className="min-w-0 flex-1">
          <h2 id="hari-ini" className="font-display text-[24px] font-bold">Latihan hari ini</h2>
          <p className="mt-1 text-[14.5px]">
            {has("pg")
              ? pgTotal - pgOk > 0 ? `${pgTotal - pgOk} dari ${pgTotal} soal pilihan ganda belum benar. Sepuluh soal sehari cukup untuk menjaga ritme.` : "Semua soal pilihan ganda sudah benar."
              : `${tally.done} dari ${tally.total} bagian selesai.`}
          </p>
          <div className="mt-4 flex flex-wrap gap-3">
            {has("pg") && <Link to={`${base}/latihan/pg?mulai=10`} className="btn btn-primary">Mulai 10 soal</Link>}
            {has("materi") && <Link to={`${base}/materi`} className="btn btn-outline">Buka materi</Link>}
            {has("ujian") && <Link to={`${base}/ujian`} className="btn btn-outline">Simulasi ujian</Link>}
          </div>
        </div>
      </section>

      {tiles.length > 0 && (
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3" aria-label="Kemajuan per bagian">
          {tiles.map(({ it, c }) => (
            <li key={it.to}>
              <Link to={`${base}/${it.to}`} className="card block p-4 no-underline hover:translate-x-px hover:translate-y-px">
                <p className="eyebrow">{it.group}</p>
                <p className="mt-2 font-display text-[18px] font-bold">{it.label}</p>
                <p className="mb-2 mt-1 font-mono text-[12px] text-muted">{c.done} dari {c.total} ({pct(c.done, c.total)}%)</p>
                <Meter done={c.done} total={c.total} />
              </Link>
            </li>
          ))}
          {has("kuis") && (
            <li className="card p-4"><p className="eyebrow">Kuis tebak</p><p className="mt-2 font-display text-[18px] font-bold">Skor terbaik {p.kuis.best}/10</p><p className="font-mono text-[12px] text-muted">{p.kuis.plays}x dimainkan</p></li>
          )}
          {has("ujian") && (
            <li className="card p-4"><p className="eyebrow">Simulasi ujian</p><p className="mt-2 font-display text-[18px] font-bold">{lastExam ? `Nilai terakhir ${lastExam.score}` : "Belum dicoba"}</p><p className="font-mono text-[12px] text-muted">{p.ujian.length}x dicoba</p></li>
          )}
        </ul>
      )}

      {has("pg") && pgState.status === "ready" && <MasteryMap pg={pgState.data} p={p} base={base} />}

      {entry.rencana.length > 0 && (
        <section className="card p-5" aria-labelledby="rencana-judul">
          <div className="flex flex-wrap items-baseline gap-x-4">
            <h2 id="rencana-judul" className="font-display text-[22px] font-bold">Rencana {entry.rencana.length} hari</h2>
            <p className="font-mono text-[12px] text-muted">{Object.keys(p.rencana).length} dari {entry.rencana.length} hari</p>
          </div>
          <div className="mt-3"><Meter done={Object.keys(p.rencana).length} total={entry.rencana.length} /></div>
          <ol className="mt-4 divide-y-2 divide-dashed divide-line">
            {entry.rencana.map((d, i) => (
              <li key={d.hari} className="flex gap-3 py-3">
                <input id={`plan-${i}`} type="checkbox" className="mt-1 size-4 accent-teal-deep" checked={Boolean(p.rencana[String(i)])} onChange={() => progress.togglePlan(subject.slug, i)} />
                <div>
                  <label htmlFor={`plan-${i}`} className="text-[14.5px]"><b>{d.hari}.</b> {d.isi}</label>
                  <p className="mt-1 flex flex-wrap gap-x-3 text-[13px]">
                    {d.tautan.map((t) => <Link key={t.ke} to={`${base}/${t.ke}`} className="font-bold text-teal-deep underline">{t.label}</Link>)}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </section>
      )}
    </div>
  );
}
