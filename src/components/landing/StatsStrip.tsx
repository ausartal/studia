import type { LibraryTotals } from "../../content/subjects.ts";

const nf = new Intl.NumberFormat("id-ID");

export function StatsStrip({ totals }: { totals: LibraryTotals }) {
  const items = [
    { value: totals.subjects, label: `mata kuliah, ${totals.ready} sudah siap` },
    { value: totals.soal, label: "soal latihan" },
    { value: totals.materi, label: "bab materi" },
  ];
  return (
    <section aria-label="Isi perpustakaan" className="border-y-2 border-ink bg-teal-deep text-white">
      <dl className="wrap grid gap-5 py-6 sm:grid-cols-3">
        {items.map((it) => (
          <div key={it.label} className="flex items-baseline gap-3">
            <dd className="order-1 font-display text-[46px] font-extrabold leading-none">{nf.format(it.value)}</dd>
            <dt className="order-2 border-b-2 border-tang pb-0.5 text-[13px] text-white/90">{it.label}</dt>
          </div>
        ))}
      </dl>
    </section>
  );
}
