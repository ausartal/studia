import type { LibraryTotals } from "../../content/subjects.ts";

const nf = new Intl.NumberFormat("id-ID");

/** Tiga sel sama lebar dengan pemisah, jadi pita ini terisi penuh di layar selebar apa pun. */
export function StatsStrip({ totals }: { totals: LibraryTotals }) {
  const items = [
    { value: totals.subjects, label: "mata kuliah", note: `${totals.ready} sudah siap dibuka` },
    { value: totals.soal, label: "soal latihan", note: "pilihan ganda sampai ujian" },
    { value: totals.materi, label: "bab materi", note: "ringkas dan berurutan" },
  ];
  return (
    <section aria-label="Isi perpustakaan" className="border-y-2 border-ink bg-teal-deep text-white">
      <dl className="wrap grid divide-y-2 divide-white/20 sm:grid-cols-3 sm:divide-x-2 sm:divide-y-0">
        {items.map((it) => (
          <div key={it.label} className="flex items-center justify-center gap-4 px-4 py-5 sm:py-6">
            <dd className="order-1 font-display text-[52px] font-extrabold leading-none">{nf.format(it.value)}</dd>
            <dt className="order-2 leading-tight">
              <span className="block text-[16px] font-bold">{it.label}</span>
              <span className="mt-1 block border-t-2 border-tang pt-1 text-[12.5px] text-white/80">{it.note}</span>
            </dt>
          </div>
        ))}
      </dl>
    </section>
  );
}
