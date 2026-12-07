import { Link } from "react-router";
import { catalogOf } from "../../content/catalog.ts";
import type { Subject } from "../../content/subjects.ts";

function Check({ size = 16 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M4 13l5 5L20 6" />
    </svg>
  );
}

/** Ilustrasi dekoratif: contoh rencana belajar sehari, diisi data mata kuliah pertama yang siap. */
function StudyPlan({ subject }: { subject: Subject | undefined }) {
  const entry = subject ? catalogOf(subject.slug) : undefined;
  const chapter = entry?.materi[0]?.judul ?? "Bab pertama";
  const pg = entry?.stats.soalPerJenis.pg ?? 0;
  const rows = [
    { done: true, tag: "Baca", text: chapter },
    { done: true, tag: "Latih", text: pg ? `10 dari ${pg} soal pilihan ganda` : "Soal pilihan ganda" },
    { done: false, tag: "Uji", text: "Simulasi ujian" },
  ];
  return (
    <div className="relative mx-auto w-full max-w-xl pb-12 pt-5 lg:mr-0" aria-hidden="true">
      <div className="absolute inset-x-5 bottom-12 top-5 rotate-[3deg] rounded-xl border-2 border-ink bg-teal-soft" />
      <div className="card ruled relative -rotate-1 pb-14 pl-14 pr-6 pt-7">
        <p className="eyebrow">Rencana hari ini</p>
        <ul className="mt-4">
          {rows.map((r) => (
            <li key={r.tag} className="flex h-14 items-center gap-3">
              <span className={`grid size-7 shrink-0 place-items-center rounded-full border-2 ${r.done ? "border-ink bg-leaf text-white" : "border-dashed border-ink bg-white"}`}>
                {r.done && <Check size={14} />}
              </span>
              <span className="min-w-0 leading-tight">
                <span className="block font-mono text-[11px] uppercase tracking-widest text-muted">{r.tag}</span>
                <span className={`block truncate text-[15px] font-bold ${r.done ? "" : "text-teal-deep"}`}>{r.text}</span>
              </span>
            </li>
          ))}
        </ul>
        <span className="stamp absolute -right-3 -top-4 !text-[13px]"><Check size={14} /> Bisa</span>
      </div>

      <div className="absolute bottom-0 -left-3 w-44 -rotate-3 rounded-xl border-2 border-ink bg-white p-3 shadow-[4px_4px_0_var(--color-tang)]">
        <p className="font-mono text-[10.5px] uppercase tracking-widest text-muted">Soal 3 dari 10</p>
        <span className="mt-2 block h-2 w-full rounded-full bg-line" />
        <span className="mt-1.5 block h-2 w-2/3 rounded-full bg-line" />
        <div className="mt-3 flex gap-1.5">
          {["A", "B", "C", "D"].map((l) => (
            <span key={l} className={`grid size-7 place-items-center rounded-md border-2 border-ink font-mono text-[11px] font-bold ${l === "C" ? "bg-leaf text-white" : "bg-paper"}`}>{l}</span>
          ))}
        </div>
      </div>

      <div className="absolute bottom-3 right-3 grid size-16 place-items-center rounded-full border-2 border-ink bg-white shadow-[3px_3px_0_var(--color-teal)]">
        <img src="/studia-light.png" alt="" width={44} height={44} className="size-11" />
      </div>
    </div>
  );
}

export function Hero({ starter }: { starter: Subject | undefined }) {
  return (
    <section className="wrap grid items-center gap-x-12 gap-y-8 py-10 md:grid-cols-2 lg:py-14">
      <div>
        <p className="eyebrow">Perpustakaan belajar</p>
        <h1 className="mt-4 font-display text-[40px] font-extrabold leading-[1.12] tracking-tight sm:text-[50px] xl:text-[60px]">
          <span className="block">Ringkas materinya,</span>
          <span className="circled mt-1">tajam ujinya.</span>
        </h1>
        <p className="mt-5 max-w-lg text-[17px] leading-relaxed">
          Baca bab yang sudah dipadatkan, lalu uji dirimu dengan soal bertingkat dan simulasi ujian. Pilih mata kuliah, lalu mulai dari bab pertama.
        </p>
        <div className="mt-7 flex flex-wrap gap-3">
          <a href="#perpustakaan" className="btn btn-primary px-5 py-3 text-[15px]">Lihat perpustakaan</a>
          {starter && (
            <Link to={`/${starter.slug}`} className="btn btn-outline px-5 py-3 text-[15px]">
              Mulai {starter.title}
            </Link>
          )}
        </div>
        <ul className="mt-6 flex flex-wrap gap-x-5 gap-y-2 text-[13.5px] font-semibold">
          {["Tanpa akun", "Tanpa unggah ke server", "Progres tersimpan di perangkatmu"].map((t) => (
            <li key={t} className="flex items-center gap-1.5"><span className="text-leaf"><Check size={15} /></span>{t}</li>
          ))}
        </ul>
      </div>
      <StudyPlan subject={starter} />
    </section>
  );
}
