import { Link } from "react-router";
import { featureChips } from "../../content/features.ts";
import type { Subject } from "../../content/subjects.ts";

export function SubjectCard({ subject }: { subject: Subject }) {
  const ready = subject.status === "ready";
  const { materi, kasus, soal } = subject.stats;
  const chips = featureChips(subject.features);
  const rows = [
    materi > 0 && { k: "Materi", v: `${materi} bab` },
    kasus > 0 && { k: "Kasus", v: `${kasus}` },
    soal > 0 && { k: "Latihan", v: `${soal} soal` },
  ].filter((r): r is { k: string; v: string } => r !== false);

  return (
    <li>
      <article className={`card flex h-full flex-col overflow-hidden ${ready ? "" : "border-dashed bg-white/70 shadow-none"}`}>
        <div className={`flex items-center gap-4 border-b-2 px-5 py-4 ${ready ? "border-ink bg-teal-soft" : "border-dashed border-ink bg-paper"}`}>
          <span className={`mark ${ready ? "" : "!text-muted !shadow-none"}`} aria-hidden="true">{subject.mark}</span>
          <div className="min-w-0">
            <h3 className="font-display text-[26px] font-bold leading-none">{subject.title}</h3>
            <p className={`mt-1.5 text-[12.5px] font-semibold ${ready ? "text-leaf" : "text-muted"}`}>{ready ? "Siap dipakai" : "Segera hadir"}</p>
          </div>
        </div>

        <div className="flex grow flex-col p-5">
          <p className="text-[15px] leading-relaxed">{subject.tagline}</p>

          {ready && (
            <>
              <dl className="mt-4 text-[14px]">
                {rows.map((r) => (
                  <div key={r.k} className="flex justify-between border-t border-line py-1.5">
                    <dt className="text-muted">{r.k}</dt>
                    <dd className="font-mono font-bold">{r.v}</dd>
                  </div>
                ))}
              </dl>
              <ul className="mt-3 flex flex-wrap gap-1.5" aria-label="Fitur">
                {chips.map((c) => <li key={c} className="chip">{c}</li>)}
              </ul>
            </>
          )}

          <div className="mt-auto pt-6">
            {ready ? (
              <Link to={`/${subject.slug}`} className="btn btn-teal w-full py-2.5 text-[14px]" aria-label={`Buka ${subject.title}`}>Buka</Link>
            ) : (
              <button type="button" className="btn btn-outline w-full py-2.5" disabled aria-label={`${subject.title}, segera hadir`}>Buka</button>
            )}
          </div>
        </div>
      </article>
    </li>
  );
}
