import { useMemo, useState } from "react";
import { Link } from "react-router";
import { useContent } from "../../content/loaders.ts";
import type { Pg } from "../../content/schema.ts";

const LETTERS = ["A", "B", "C", "D"];

/** Soal yang cukup pendek untuk muat di kartu hero. */
function shortOnes(pg: readonly Pg[]): Pg[] {
  return pg.filter((q) => q.q.length <= 150 && q.opts.length === 4 && q.opts.every((o) => o.length <= 80));
}

/** Satu soal asli dari bank soal, bisa langsung dijawab tanpa membuka mata kuliah. */
export function TrySample({ slug, total }: { slug: string; total: number }) {
  const state = useContent(slug, "pg");
  const pool = useMemo(() => (state.status === "ready" ? shortOnes(state.data) : []), [state]);
  const [offset, setOffset] = useState(0);
  const [picked, setPicked] = useState<number | null>(null);

  const day = Math.floor(Date.now() / 86_400_000);
  const q = pool.length ? pool[(day + offset) % pool.length] : undefined;

  return (
    <div className="card relative bg-sheet p-5 sm:p-6" style={{ boxShadow: "6px 6px 0 var(--color-ink)" }}>
      <div className="flex items-center justify-between gap-3 border-b-2 border-dashed border-line pb-3">
        <p className="font-display text-[20px] font-bold leading-none">Coba satu soal</p>
        {q && <span className="chip">{q.topik}</span>}
      </div>

      {!q ? (
        <div className="mt-4 space-y-3" role="status" aria-label="Memuat soal">
          <span className="block h-4 w-full rounded bg-line" />
          <span className="block h-4 w-3/4 rounded bg-line" />
          {LETTERS.map((l) => <span key={l} className="block h-11 rounded-lg border-2 border-line" />)}
        </div>
      ) : (
        <>
          <p className="mt-4 text-[16px] font-semibold leading-snug">{q.q}</p>
          <ul className="mt-4 grid gap-2">
            {q.opts.map((o, i) => {
              const done = picked !== null;
              const right = i === q.ans;
              const mine = picked === i;
              const tone = !done
                ? "border-ink bg-white hover:bg-teal-soft"
                : right ? "border-leaf bg-leaf-soft" : mine ? "border-brick bg-brick-soft" : "border-line bg-white text-muted";
              return (
                <li key={o}>
                  <button
                    type="button"
                    disabled={done}
                    onClick={() => setPicked(i)}
                    className={`flex w-full items-start gap-3 rounded-lg border-2 px-3 py-2 text-left text-[14.5px] leading-snug transition-colors disabled:cursor-default ${tone}`}
                  >
                    <span className={`mt-px grid size-6 shrink-0 place-items-center rounded-md border-2 font-mono text-[12px] font-bold ${done && right ? "border-leaf bg-leaf text-white" : done && mine ? "border-brick bg-brick text-white" : "border-current"}`}>
                      {LETTERS[i]}
                    </span>
                    <span>{o}</span>
                  </button>
                </li>
              );
            })}
          </ul>

          <div aria-live="polite" className="mt-4">
            {picked === null ? (
              <p className="text-[13px] text-muted">Pilih satu jawaban. Pembahasan muncul setelahnya.</p>
            ) : (
              <>
                <p className={`text-[14px] font-bold ${picked === q.ans ? "text-leaf" : "text-brick"}`}>
                  {picked === q.ans ? "Tepat." : `Belum tepat. Jawabannya ${LETTERS[q.ans]}.`}
                </p>
                <p className="mt-1 text-[14px] leading-relaxed">{q.e}</p>
                <div className="mt-3 flex flex-wrap items-center gap-2">
                  <Link to={`/${slug}/latihan/pg`} className="btn btn-teal">Lanjut ke {total} soal</Link>
                  <button type="button" className="btn btn-ghost" onClick={() => { setOffset((n) => n + 1); setPicked(null); }}>
                    Soal lain
                  </button>
                </div>
              </>
            )}
          </div>
        </>
      )}
    </div>
  );
}
