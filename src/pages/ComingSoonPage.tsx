import { Link } from "react-router";
import type { Subject } from "../content/subjects.ts";

export function ComingSoonPage({ subject }: { subject: Subject }) {
  return (
    <section className="wrap py-16">
      <p className="eyebrow">Segera hadir</p>
      <h1 className="mt-3 font-display text-[44px] font-extrabold leading-[1.05] tracking-tight sm:text-[56px]">{subject.title}</h1>
      <p className="mt-4 max-w-xl text-[16px] leading-relaxed">{subject.tagline}</p>
      <div className="note mt-8 max-w-xl">
        <p className="font-display text-[18px] font-bold">Materinya belum masuk.</p>
        <p className="mt-1 text-[14.5px] leading-relaxed">
          Begitu bab dan soalnya siap, halaman ini berubah jadi ruang belajar lengkap. Punya catatan kuliah untuk mata kuliah ini?{" "}
          <a className="font-bold underline hover:text-teal-deep" href={`mailto:works.scripta@gmail.com?subject=${encodeURIComponent("Materi " + subject.title)}`}>Kirim ke SCRIPTA</a>.
        </p>
      </div>
      <Link to="/" className="btn btn-outline mt-8">Kembali ke perpustakaan</Link>
    </section>
  );
}
