import type { Subject } from "../../content/subjects.ts";
import { SubjectCard } from "./SubjectCard.tsx";

export function Library({ subjects }: { subjects: readonly Subject[] }) {
  return (
    <section id="perpustakaan" aria-labelledby="perpustakaan-judul" className="wrap scroll-mt-4 py-14">
      <p className="eyebrow">Perpustakaan</p>
      <h2 id="perpustakaan-judul" className="mt-3 font-display text-[34px] font-bold leading-tight">
        Pilih mata kuliahmu.
      </h2>
      <ul className="mt-10 grid grid-cols-[repeat(auto-fill,minmax(290px,1fr))] gap-8">
        {subjects.map((s, i) => <SubjectCard key={s.slug} subject={s} index={i} />)}
      </ul>
    </section>
  );
}
