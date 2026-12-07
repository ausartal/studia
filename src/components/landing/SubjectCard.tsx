import { Link } from "react-router";
import { featureChips } from "../../content/features.ts";
import type { Subject } from "../../content/subjects.ts";

export function SubjectCard({ subject, index }: { subject: Subject; index: number }) {
  const ready = subject.status === "ready";
  const { materi, kasus, soal } = subject.stats;
  const chips = featureChips(subject.features);
  const counts = [
    materi > 0 && `${materi} bab`,
    kasus > 0 && `${kasus} kasus`,
    soal > 0 && `${soal} soal`,
  ].filter(Boolean);

  return (
    <li className="relative">
      <article className={`card relative flex h-full flex-col p-6 pt-8 ${ready ? "" : "border-dashed bg-white/70 shadow-none"}`}>
        <span className="step-no" aria-hidden="true">{index + 1}</span>
        <h3 className="font-display text-[26px] font-bold leading-tight">{subject.title}</h3>
        <p className="mt-1 text-[14.5px] leading-relaxed">{subject.tagline}</p>

        {ready ? (
          <>
            <ul className="mt-4 flex flex-wrap gap-1.5" aria-label="Fitur">
              {chips.map((c) => <li key={c} className="chip">{c}</li>)}
            </ul>
            <p className="mt-4 font-mono text-[12px] text-muted">{counts.join(" · ")}</p>
          </>
        ) : (
          <p className="mt-4 font-mono text-[12px] uppercase tracking-widest text-muted">Segera hadir</p>
        )}

        <div className="mt-auto pt-5">
          {ready ? (
            <Link to={`/${subject.slug}`} className="btn btn-teal" aria-label={`Buka ${subject.title}`}>Buka</Link>
          ) : (
            <button type="button" className="btn btn-outline" disabled aria-label={`${subject.title}, segera hadir`}>Buka</button>
          )}
        </div>
      </article>
    </li>
  );
}
