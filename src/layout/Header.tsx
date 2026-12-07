import { useState } from "react";
import { Link, NavLink, useParams } from "react-router";
import { DataDialog } from "../components/DataDialog.tsx";
import { catalogOf } from "../content/catalog.ts";
import { findSubject, subjects } from "../content/subjects.ts";
import { pct } from "../lib/random.ts";
import { emptySubject, subjectTally } from "../progress/model.ts";
import { useProgressFile } from "../progress/hooks.ts";

const NAV = [
  { to: "/", label: "Perpustakaan", end: true },
  { to: "/progres", label: "Rapor", end: false },
] as const;

export function Header() {
  const { subject: slug } = useParams();
  const file = useProgressFile();
  const [dataOpen, setDataOpen] = useState(false);
  const current = slug ? findSubject(slug) : undefined;
  const scope = current ? [current] : subjects.filter((s) => s.status === "ready");
  const tallies = scope.map((s) => subjectTally(file.subjects[s.slug] ?? emptySubject(), catalogOf(s.slug)));
  const percent = pct(tallies.reduce((a, t) => a + t.done, 0), tallies.reduce((a, t) => a + t.total, 0));
  const open = current && current.status === "ready" ? current : undefined;
  const label = open ? open.title : "Semua mata kuliah";

  return (
    <header>
      <div className="border-b border-ink/30 bg-sheet/80 backdrop-blur">
        <div className="wrap flex flex-wrap items-center gap-x-3 gap-y-3 py-3">
          <div className="mr-auto flex items-center gap-4">
            <Link to="/" className="group flex items-center gap-3" aria-label="Studia, ke beranda">
              <img src="/studia-light.png" alt="" width={44} height={44} className="size-11 transition-transform group-hover:-rotate-6" />
              <span className="leading-none">
                <span className="block font-display text-[26px] font-bold tracking-tight">Studia</span>
                <span className="mt-1 hidden text-[11.5px] text-muted sm:block">Ringkas materinya, tajam ujinya.</span>
              </span>
            </Link>
            <a
              href="https://scripta.web.id"
              target="_blank"
              rel="noopener noreferrer"
              className="hidden items-center gap-2 border-l border-ink/25 pl-4 text-[11.5px] leading-tight text-muted hover:text-ink sm:flex"
              aria-label="SCRIPTA Team, buka scripta.web.id"
            >
              <img src="/scripta.png" alt="" width={32} height={32} className="size-8 object-contain" />
              <span>oleh<br /><span className="font-semibold text-ink">SCRIPTA</span></span>
            </a>
          </div>

          <nav aria-label="Utama" className="order-last flex w-full items-stretch gap-1 rounded-lg border border-ink/40 bg-paper/70 p-1 md:order-none md:w-auto">
            {NAV.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                className={({ isActive }) =>
                  `flex flex-1 items-center justify-center rounded-md px-4 py-1.5 text-[13px] font-medium transition-colors md:flex-none ${
                    isActive ? "bg-teal-soft text-teal-deep shadow-[inset_0_-2px_0_var(--color-tang)]" : "hover:bg-teal-soft/60"
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          <div className="hidden items-center gap-3 rounded-lg border border-ink/40 bg-paper/70 px-3 py-1.5 md:flex" role="group" aria-label={`Progres ${label}: ${percent} persen`}>
            <div>
              <p className="font-mono text-[10.5px] uppercase leading-none tracking-widest text-muted">Progres</p>
              <p className="mt-1 max-w-[9rem] truncate text-[12.5px] font-medium leading-none">{label}</p>
            </div>
            <div className="h-2.5 w-20 overflow-hidden rounded-full border border-ink/50 bg-white">
              <div className="h-full bg-tang" style={{ width: `${percent}%` }} />
            </div>
            <span className="min-w-[2.75rem] text-right font-mono text-[13px] font-medium">{percent}%</span>
          </div>

          <button type="button" className="btn btn-primary" onClick={() => setDataOpen(true)}>Data</button>
        </div>
      </div>
      <div className="binding" aria-hidden="true" />
      {open && (
        <div className="border-b-2 border-ink bg-teal-soft">
          <div className="wrap flex items-center justify-between gap-4 py-2 text-[13.5px]">
            <p className="flex min-w-0 items-center gap-2">
              <Link to="/" className="shrink-0 text-muted underline-offset-2 hover:text-ink hover:underline">Perpustakaan</Link>
              <span aria-hidden="true" className="text-muted">/</span>
              <span className="truncate font-bold">{open.title}</span>
            </p>
            <p className="hidden shrink-0 text-muted sm:block">{open.stats.materi} bab, {open.stats.soal} soal</p>
          </div>
        </div>
      )}
      <DataDialog open={dataOpen} onClose={() => setDataOpen(false)} />
    </header>
  );
}
