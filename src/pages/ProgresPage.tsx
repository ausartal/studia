import { useState } from "react";
import { Link } from "react-router";
import { DataDialog } from "../components/DataDialog.tsx";
import { Meter } from "../components/Meter.tsx";
import { PageHeader } from "../components/PageHeader.tsx";
import { Ring } from "../components/Ring.tsx";
import { catalogOf } from "../content/catalog.ts";
import { subjects } from "../content/subjects.ts";
import { subjectTally } from "../progress/model.ts";
import { useProgressFile } from "../progress/hooks.ts";
import { emptySubject } from "../progress/model.ts";

export function ProgresPage() {
  const file = useProgressFile();
  const [open, setOpen] = useState(false);
  return (
    <section className="wrap py-10">
      <PageHeader eyebrow="Progres" title="Kemajuan belajarmu">Semua angka dihitung dari data di perangkat ini. Tidak ada yang dikirim ke server.</PageHeader>
      <ul className="grid gap-6 md:grid-cols-2">
        {subjects.map((s) => {
          const ready = s.status === "ready";
          const t = subjectTally(file.subjects[s.slug] ?? emptySubject(), catalogOf(s.slug));
          return (
            <li key={s.slug} className={`card p-5 ${ready ? "" : "border-dashed bg-white/70 shadow-none"}`}>
              <div className="flex items-center gap-5">
                {ready ? <Ring percent={t.percent} /> : <span className="grid size-[84px] shrink-0 place-items-center rounded-full border-2 border-dashed border-ink font-mono text-[11px] uppercase">Segera</span>}
                <div className="min-w-0 flex-1">
                  <h2 className="font-display text-[22px] font-bold">{s.title}</h2>
                  {ready ? <><p className="mb-2 mt-1 font-mono text-[12px] text-muted">{t.done} dari {t.total} bagian selesai</p><Meter done={t.done} total={t.total} /></> : <p className="mt-1 text-[14px] text-muted">Belum ada materi.</p>}
                </div>
              </div>
              {ready && <Link to={`/${s.slug}`} className="btn btn-teal mt-4">Lanjut belajar</Link>}
            </li>
          );
        })}
      </ul>
      <div className="note mt-10 max-w-xl">
        <p className="font-display text-[18px] font-bold">Pindah perangkat?</p>
        <p className="mt-1 text-[14.5px]">Ekspor progresmu jadi berkas JSON, lalu impor di perangkat lain.</p>
        <button type="button" className="btn btn-primary mt-3" onClick={() => setOpen(true)}>Kelola data</button>
      </div>
      <DataDialog open={open} onClose={() => setOpen(false)} />
    </section>
  );
}
