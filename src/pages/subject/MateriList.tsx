import { Link } from "react-router";
import { PageHeader } from "../../components/PageHeader.tsx";
import { useSubjectProgress } from "../../progress/hooks.ts";
import { useSubject } from "../../subject/context.ts";

export default function MateriList() {
  const { subject, entry } = useSubject();
  const p = useSubjectProgress(subject.slug);
  return (
    <>
      <PageHeader eyebrow="Materi" title={`${entry.materi.length} bab, urut dari dasar`}>
        Baca berurutan, dan tandai bab yang sudah selesai.
      </PageHeader>
      <ul className="grid gap-6 sm:grid-cols-2">
        {entry.materi.map((m, i) => (
          <li key={m.slug}>
            <Link to={`/${subject.slug}/materi/${m.slug}`} className="card relative block h-full p-5 pt-7 no-underline hover:translate-x-px hover:translate-y-px">
              <span className="step-no" aria-hidden="true">{i + 1}</span>
              <h2 className="font-display text-[20px] font-bold leading-snug">{m.judul}</h2>
              <p className="mt-2 flex items-center gap-2 text-[13px] text-muted">
                <span className="font-mono">{m.menit} menit baca</span>
                {p.materi[m.slug] && <span className="chip !border-leaf !text-leaf">Selesai</span>}
              </p>
            </Link>
          </li>
        ))}
      </ul>
    </>
  );
}
