import { Link } from "react-router";
import type { LibraryTotals, Subject } from "../../content/subjects.ts";
import { TrySample } from "./TrySample.tsx";

const nf = new Intl.NumberFormat("id-ID");

function Figures({ totals }: { totals: LibraryTotals }) {
  const items = [
    { value: totals.soal, label: "soal latihan" },
    { value: totals.materi, label: "bab materi" },
    { value: totals.ready, label: "mata kuliah siap" },
  ];
  return (
    <dl className="mt-10 grid max-w-xl grid-cols-3 divide-x-2 divide-ink border-y-2 border-ink">
      {items.map((it) => (
        <div key={it.label} className="px-4 py-3 first:pl-0">
          <dd className="font-display text-[34px] font-extrabold leading-none tabular-nums sm:text-[40px]">{nf.format(it.value)}</dd>
          <dt className="mt-1 text-[12.5px] leading-tight text-muted">{it.label}</dt>
        </div>
      ))}
    </dl>
  );
}

export function Hero({ starter, totals }: { starter: Subject | undefined; totals: LibraryTotals }) {
  const pg = starter?.stats.soalPerJenis.pg ?? 0;
  return (
    <section className="wrap grid items-center gap-x-14 gap-y-12 py-12 lg:grid-cols-[1.1fr_1fr] lg:py-20">
      <div>
        <h1 className="font-display text-[46px] font-extrabold leading-[1.02] tracking-tight sm:text-[64px] xl:text-[58px] 2xl:text-[64px]">
          <span className="block">Ringkas materinya,</span>
          <span className="sharpen mt-1 text-teal-deep">tajam ujinya.</span>
        </h1>
        <p className="mt-8 max-w-[34rem] text-[17.5px] leading-relaxed">
          Baca bab yang sudah dipadatkan, lalu uji dirimu dengan soal bertingkat dan simulasi ujian.
          Tanpa akun; progresmu tersimpan di perangkat ini.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          {starter && <Link to={`/${starter.slug}`} className="btn btn-primary px-6 py-3 text-[15px]">Mulai {starter.title}</Link>}
          <a href="#perpustakaan" className="btn btn-outline px-6 py-3 text-[15px]">Lihat semua mata kuliah</a>
        </div>
        <Figures totals={totals} />
      </div>

      {starter && pg > 0 && (
        <div className="rounded-2xl border-2 border-ink bg-teal-deep p-4 sm:p-7">
          <TrySample slug={starter.slug} total={pg} />
        </div>
      )}
    </section>
  );
}
