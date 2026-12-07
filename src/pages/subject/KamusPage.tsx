import { useMemo, useState } from "react";
import { Async } from "../../components/Async.tsx";
import { Code } from "../../components/Code.tsx";
import { PageHeader } from "../../components/PageHeader.tsx";
import { useContent } from "../../content/loaders.ts";
import type { Kamus } from "../../content/schema.ts";
import type { KamusLabels } from "../../content/subjects.ts";
import { useSubject } from "../../subject/context.ts";

const CODE_LABELS: KamusLabels = { teknik: "Teknik perbaikan", prinsip: "Prinsip yang dilanggar", pembeda: "Pembeda", snippet: "Contoh kode", plainSnippet: false };

const TONES = ["border-l-teal", "border-l-tang", "border-l-leaf", "border-l-brick", "border-l-ink"] as const;

function KamusList({ items, labels }: { items: Kamus[]; labels: KamusLabels }) {
  const [query, setQuery] = useState("");
  const [cat, setCat] = useState("");
  const cats = useMemo(() => [...new Set(items.map((k) => k.kategori))], [items]);
  const q = query.trim().toLowerCase();
  const shown = items.filter(
    (k) => (!cat || k.kategori === cat) && (!q || `${k.nama} ${k.teknik.join(" ")} ${k.ciri}`.toLowerCase().includes(q)),
  );

  return (
    <>
      <div className="mb-6 flex flex-wrap items-center gap-2">
        <label className="sr-only" htmlFor="kamus-q">Cari istilah atau teknik</label>
        <input id="kamus-q" type="search" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Cari istilah atau teknik..."
          className="w-full max-w-xs rounded-lg border-2 border-ink bg-white px-3 py-2 text-[14px]" />
        <div className="flex flex-wrap gap-1.5" role="group" aria-label="Filter kategori">
          {["", ...cats].map((c) => (
            <button key={c || "semua"} type="button" aria-pressed={cat === c} onClick={() => setCat(c)}
              className={`chip cursor-pointer ${cat === c ? "!bg-ink !text-white" : ""}`}>{c || "Semua"}</button>
          ))}
        </div>
      </div>
      <p role="status" className="sr-only">{shown.length} istilah ditampilkan</p>
      {shown.length === 0 && <p className="note">Tidak ada yang cocok. Coba kata lain.</p>}
      <div className="grid gap-4">
        {shown.map((k) => (
          <details key={k.nama} className={`card group border-l-[10px] ${TONES[cats.indexOf(k.kategori) % TONES.length]}`}>
            <summary className="flex cursor-pointer list-none items-center gap-3 p-4">
              <h2 className="font-display text-[19px] font-bold">{k.nama}</h2>
              <span className="chip">{k.kategori}</span>
              <span aria-hidden="true" className="ml-auto font-mono text-[18px] group-open:rotate-45">+</span>
            </summary>
            <dl className="space-y-3 border-t-2 border-dashed border-line p-4 text-[14.5px] leading-relaxed">
              <div><dt className="eyebrow">Ciri</dt><dd className="mt-1.5">{k.ciri}</dd></div>
              <div><dt className="eyebrow">{labels.teknik}</dt><dd className="mt-1.5 flex flex-wrap gap-1.5">{k.teknik.map((t) => <span key={t} className="chip">{t}</span>)}</dd></div>
              <div><dt className="eyebrow">{labels.prinsip}</dt><dd className="mt-1.5">{k.prinsip}</dd></div>
              <div><dt className="eyebrow">{labels.pembeda}</dt><dd className="mt-1.5">{k.pembeda}</dd></div>
              <div><dt className="eyebrow">{labels.snippet}</dt><dd className="mt-1.5">{labels.plainSnippet ? <p>{k.snippet}</p> : <Code code={k.snippet} label={`Contoh ${k.nama}`} />}</dd></div>
            </dl>
          </details>
        ))}
      </div>
    </>
  );
}

export default function KamusPage() {
  const { subject } = useSubject();
  const state = useContent(subject.slug, "kamus");
  return (
    <>
      <PageHeader eyebrow="Kamus" title={state.status === "ready" ? `Kamus ${state.data.length} istilah` : "Kamus"}>
        {subject.kamusLabels ? "Ciri, contoh, kunci mengingat, dan cara membedakan tiap istilah dari yang mirip." : "Ciri, teknik perbaikan, prinsip yang dilanggar, dan cara membedakannya dari istilah yang mirip."}
      </PageHeader>
      <Async state={state}>{(items) => <KamusList items={items} labels={subject.kamusLabels ?? CODE_LABELS} />}</Async>
    </>
  );
}
