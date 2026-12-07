import { useEffect, useRef, useState } from "react";
import { Link, useParams } from "react-router";
import { Async } from "../../components/Async.tsx";
import { Markdown, type Heading } from "../../components/Markdown.tsx";
import { useContent } from "../../content/loaders.ts";
import { progress, useSubjectProgress } from "../../progress/hooks.ts";
import { useSubject } from "../../subject/context.ts";
import { NotFoundPage } from "../NotFoundPage.tsx";

export default function MateriPage() {
  const { slug = "" } = useParams();
  const { subject, entry } = useSubject();
  const p = useSubjectProgress(subject.slug);
  const state = useContent(subject.slug, "materi");
  const [headings, setHeadings] = useState<Heading[]>([]);
  const top = useRef<HTMLHeadingElement>(null);

  const index = entry.materi.findIndex((m) => m.slug === slug);
  useEffect(() => { window.scrollTo(0, 0); top.current?.focus({ preventScroll: true }); }, [slug]);
  if (index < 0) return <NotFoundPage />;

  const meta = entry.materi[index]!;
  const prev = entry.materi[index - 1];
  const next = entry.materi[index + 1];
  const done = Boolean(p.materi[slug]);
  const base = `/${subject.slug}`;

  return (
    <div className="grid gap-8 xl:grid-cols-[1fr_200px]">
      <article className="min-w-0">
        <p className="eyebrow">Bab {index + 1}</p>
        <h1 ref={top} tabIndex={-1} className="mt-3 font-display text-[34px] font-extrabold leading-[1.1] tracking-tight outline-none sm:text-[42px]">{meta.judul}</h1>
        <p className="mt-2 font-mono text-[12px] text-muted">{meta.menit} menit baca</p>

        <Async state={state}>
          {(docs) => {
            const doc = docs.find((d) => d.slug === slug);
            return doc ? <Markdown md={doc.md.replace(/^# .+\n/, "")} className="mt-6" onHeadings={setHeadings} /> : <p>Bab tidak ditemukan.</p>;
          }}
        </Async>

        <div className="no-print mt-10 border-t-2 border-dashed border-line pt-6">
          <button type="button" aria-pressed={done} className={`btn ${done ? "btn-outline" : "btn-primary"}`} onClick={() => progress.toggleMateri(subject.slug, slug)}>
            {done ? "Tandai belum selesai" : "Tandai bab ini selesai"}
          </button>
          <nav aria-label="Bab lain" className="mt-6 flex flex-wrap justify-between gap-3">
            {prev ? <Link className="btn btn-outline" to={`${base}/materi/${prev.slug}`}>← {prev.judul}</Link> : <span />}
            {next ? <Link className="btn btn-teal" to={`${base}/materi/${next.slug}`}>{next.judul} →</Link>
              : subject.features.includes("kasus") ? <Link className="btn btn-teal" to={`${base}/kasus`}>Lanjut ke kasus →</Link> : null}
          </nav>
        </div>
      </article>

      {headings.length > 0 && (
        <nav aria-label="Di halaman ini" className="no-print hidden text-[13px] xl:block xl:sticky xl:top-4 xl:self-start">
          <p className="eyebrow mb-3">Di halaman ini</p>
          <ul className="space-y-1.5 border-l-2 border-line pl-3">
            {headings.filter((h) => h.level === 2).map((h) => (
              <li key={h.id}><a className="hover:text-teal-deep hover:underline" href={`#${h.id}`}>{h.text}</a></li>
            ))}
          </ul>
        </nav>
      )}
    </div>
  );
}
