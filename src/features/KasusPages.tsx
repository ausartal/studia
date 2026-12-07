import { useEffect, useState } from "react";
import { Link, useParams, useSearchParams } from "react-router";
import { Async } from "../components/Async.tsx";
import { Code } from "../components/Code.tsx";
import { FileViewer } from "../components/FileViewer.tsx";
import { Markdown } from "../components/Markdown.tsx";
import { Mermaid } from "../components/Mermaid.tsx";
import { PageHeader } from "../components/PageHeader.tsx";
import { useContent } from "../content/loaders.ts";
import { progress, useSubjectProgress } from "../progress/hooks.ts";
import { useSubject } from "../subject/context.ts";
import { NotFoundPage } from "../pages/NotFoundPage.tsx";
import { OutputBox } from "./ui.tsx";

export function KasusList() {
  const { subject, entry } = useSubject();
  const p = useSubjectProgress(subject.slug);
  return (
    <>
      <PageHeader eyebrow="Kasus" title={`${entry.kasus.length} kasus, kode nyata`}>Tiap kasus berisi kode yang berbau. Cari masalahnya, rapikan, lalu cocokkan dengan kunci.</PageHeader>
      <ul className="grid gap-6 sm:grid-cols-2">
        {entry.kasus.map((k) => (
          <li key={k.id}>
            <Link to={`/${subject.path}/kasus/${k.id.toLowerCase()}`} className="card relative block h-full p-5 pt-7 no-underline hover:translate-x-px hover:translate-y-px">
              <span className="step-no" aria-hidden="true">{k.id}</span>
              <h2 className="font-display text-[20px] font-bold leading-snug">{k.judul}</h2>
              <p className="mt-2 flex items-center gap-2"><span className="chip">{k.kategori}</span>{p.kasus[k.id] && <span className="chip !border-leaf !text-leaf">Selesai</span>}</p>
            </Link>
          </li>
        ))}
      </ul>
    </>
  );
}

const TABS = [["soal", "Soal"], ["kode", "Kode awal"], ["kunci", "Kunci"], ["hasil", "Hasil dan diagram"]] as const;
type Tab = (typeof TABS)[number][0];

export function KasusPage() {
  const { id = "" } = useParams();
  const { subject, entry } = useSubject();
  const p = useSubjectProgress(subject.slug);
  const [params, setParams] = useSearchParams();
  const state = useContent(subject.slug, "kasus");
  const [revealed, setRevealed] = useState(false);
  const meta = entry.kasus.find((k) => k.id.toLowerCase() === id.toLowerCase());
  const tab: Tab = TABS.some(([t]) => t === params.get("tab")) ? (params.get("tab") as Tab) : "soal";
  useEffect(() => { setRevealed(false); }, [id]);
  if (!meta) return <NotFoundPage />;
  const done = Boolean(p.kasus[meta.id]);

  return (
    <>
      <PageHeader eyebrow={`Kasus ${meta.id}`} title={meta.judul}>
        <span className="chip">{meta.kategori}</span>
      </PageHeader>
      <div className="mb-5 flex flex-wrap items-center gap-2 no-print">
        {entry.kasus.map((k) => (
          <Link key={k.id} to={`/${subject.path}/kasus/${k.id.toLowerCase()}`} aria-current={k.id === meta.id ? "page" : undefined}
            className={`chip no-underline ${k.id === meta.id ? "!bg-ink !text-white" : ""}`}>{k.id}{p.kasus[k.id] ? " ✓" : ""}</Link>
        ))}
        <button type="button" aria-pressed={done} className={`btn ml-auto ${done ? "btn-outline" : "btn-teal"}`} onClick={() => progress.toggleDone(subject.slug, "kasus", meta.id)}>
          {done ? "Selesai (batalkan)" : "Tandai selesai"}
        </button>
      </div>

      <div role="tablist" aria-label="Bagian kasus" className="mb-5 flex gap-1 overflow-x-auto overflow-y-hidden border-b-2 border-ink">
        {TABS.map(([t, label]) => (
          <button key={t} role="tab" aria-selected={tab === t} onClick={() => setParams({ tab: t }, { replace: true })}
            className={`-mb-[2px] shrink-0 rounded-t-lg border-2 border-b-0 border-ink px-4 py-2 text-[13.5px] font-bold ${tab === t ? "bg-teal-deep text-white" : "bg-teal-soft hover:bg-white"}`}>{label}</button>
        ))}
      </div>

      <Async state={state}>
        {(all) => {
          const k = all.find((x) => x.id === meta.id);
          if (!k) return <p>Kasus tidak ditemukan.</p>;
          return (
            <div role="tabpanel" className="space-y-5">
              {tab === "soal" && <Markdown md={k.soal.replace(/^# .+\n/, "")} />}
              {tab === "kode" && (
                <>
                  <p className="text-[14.5px] text-muted">Kode ini punya beberapa masalah. Cari sendiri dulu, lalu cocokkan dengan kunci.</p>
                  <FileViewer title="Kode awal" files={k.orig} />
                  <OutputBox title="Output yang harus tetap sama" text={k.before} />
                </>
              )}
              {tab === "kunci" && (revealed
                ? <Markdown md={k.kunci} />
                : <div className="card p-6 text-center"><p>Sudah mencoba sendiri? Kuncinya tersembunyi sampai kamu memintanya.</p><button type="button" className="btn btn-primary mt-4" onClick={() => setRevealed(true)}>Tampilkan kunci</button></div>)}
              {tab === "hasil" && (
                <>
                  <h2 className="font-display text-[22px] font-bold">Kode hasil refactoring</h2>
                  <FileViewer title="Hasil refactoring" files={k.sol} />
                  <div className="grid gap-3 sm:grid-cols-2"><OutputBox title="Output sebelum" text={k.before} /><OutputBox title="Output sesudah" text={k.after} /></div>
                  {k.before.trim() === k.after.trim() && <p className="inline-flex rounded-lg border-2 border-leaf bg-leaf-soft px-3 py-1.5 text-[13.5px] font-bold text-leaf">✓ Output sama: perilaku program tidak berubah</p>}
                  <h2 className="font-display text-[22px] font-bold">Class diagram</h2>
                  <Mermaid code={k.diagram} label={`Class diagram ${k.id}`} />
                  <details><summary className="cursor-pointer text-[13.5px] font-bold">Kode Mermaid</summary><div className="mt-2 overflow-hidden rounded-xl border-2 border-ink"><Code code={k.diagram} lang="plaintext" /></div></details>
                </>
              )}
            </div>
          );
        }}
      </Async>
    </>
  );
}
