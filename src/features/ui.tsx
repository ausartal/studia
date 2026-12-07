import { useId, useState, type ReactNode } from "react";
import { progress } from "../progress/hooks.ts";
import type { DoneKind } from "../progress/schema.ts";

export function Segmented<T extends string | number>({ label, value, options, onChange }: {
  label: string; value: T; options: { value: T; label: string }[]; onChange: (v: T) => void;
}) {
  return (
    <div role="group" aria-label={label} className="inline-flex overflow-hidden rounded-lg border-2 border-ink">
      {options.map((o) => (
        <button key={String(o.value)} type="button" aria-pressed={o.value === value} onClick={() => onChange(o.value)}
          className={`px-3.5 py-1.5 text-[13px] font-bold ${o.value === value ? "bg-teal-deep text-white" : "bg-white hover:bg-teal-soft"}`}>{o.label}</button>
      ))}
    </div>
  );
}

export function TopicChips({ topics, value, onChange }: { topics: string[]; value: string; onChange: (t: string) => void }) {
  return (
    <div className="flex flex-wrap gap-1.5" role="group" aria-label="Filter topik">
      {["Semua", ...topics].map((t) => (
        <button key={t} type="button" aria-pressed={t === value} onClick={() => onChange(t)}
          className={`chip cursor-pointer ${t === value ? "!bg-ink !text-white" : ""}`}>{t}</button>
      ))}
    </div>
  );
}

export function DoneToggle({ slug, kind, id, done }: { slug: string; kind: DoneKind; id: string; done: boolean }) {
  return (
    <button type="button" aria-pressed={done} className={`btn ${done ? "btn-outline" : "btn-teal"}`} onClick={() => progress.toggleDone(slug, kind, id)}>
      {done ? "Selesai (batalkan)" : "Tandai selesai"}
    </button>
  );
}

/**
 * Kerangka satu soal latihan: kepala, soal, tombol kunci, dan jawaban yang tersembunyi
 * sampai diminta. Dipakai semua jenis latihan supaya perilakunya seragam.
 */
export function ExerciseCard({ id, title, meta, tone, children, answer, revealLabel = "Tampilkan kunci", actions, onReveal }: {
  id: string; title?: string; meta?: ReactNode; tone?: "ok" | "no";
  children: ReactNode; answer: ReactNode; revealLabel?: string; actions?: ReactNode; onReveal?: () => void;
}) {
  const [open, setOpen] = useState(false);
  const panel = useId();
  const border = tone === "ok" ? "border-l-[10px] border-l-leaf" : tone === "no" ? "border-l-[10px] border-l-brick" : "";
  return (
    <article id={`soal-${id}`} className={`card p-5 ${border}`} aria-label={title ? `${id}: ${title}` : id}>
      <header className="flex flex-wrap items-center gap-2">
        <span className="rounded-md border-2 border-ink bg-teal-deep px-2 py-0.5 font-mono text-[12px] font-bold text-white">{id}</span>
        {title && <h2 className="font-display text-[19px] font-bold">{title}</h2>}
        {meta}
      </header>
      <div className="mt-3">{children}</div>
      <div className="mt-4 flex flex-wrap items-center gap-2">
        <button type="button" className="btn btn-outline" aria-expanded={open} aria-controls={panel}
          onClick={() => { setOpen((o) => { if (!o) onReveal?.(); return !o; }); }}>
          {open ? "Sembunyikan kunci" : revealLabel}
        </button>
        {actions}
      </div>
      {open && <div id={panel} className="mt-4 space-y-3 border-t-2 border-dashed border-line pt-4">{answer}</div>}
    </article>
  );
}

export function OutputBox({ title, text }: { title: string; text: string }) {
  return (
    <div>
      <h3 className="eyebrow mb-2">{title}</h3>
      <pre className="out">{text}</pre>
    </div>
  );
}
