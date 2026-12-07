import type { Subject } from "../../content/subjects.ts";
import { SubjectCard } from "./SubjectCard.tsx";

export function Library({ subjects }: { subjects: readonly Subject[] }) {
  const ready = subjects.filter((s) => s.status === "ready").length;
  return (
    <section id="perpustakaan" aria-labelledby="perpustakaan-judul" className="wrap scroll-mt-4 py-16">
      <div className="flex flex-wrap items-end justify-between gap-x-6 gap-y-2 border-b-2 border-ink pb-4">
        <h2 id="perpustakaan-judul" className="font-display text-[36px] font-bold leading-none">Mata kuliah</h2>
        <p className="text-[14px] text-muted">{ready} dari {subjects.length} sudah bisa dibuka</p>
      </div>
      <ul className="mt-8 grid grid-cols-[repeat(auto-fit,minmax(340px,1fr))] gap-7">
        {subjects.map((s) => <SubjectCard key={s.slug} subject={s} />)}
      </ul>
    </section>
  );
}
