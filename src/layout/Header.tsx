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

const cell = "flex items-center border-ink md:border-l-2";

export function Header() {
  const { subject: slug } = useParams();
  const file = useProgressFile();
  const [dataOpen, setDataOpen] = useState(false);
  const current = slug ? findSubject(slug) : undefined;
  const open = current && current.status === "ready" ? current : undefined;
  const scope = open ? [open] : subjects.filter((s) => s.status === "ready");
  const tallies = scope.map((s) => subjectTally(file.subjects[s.slug] ?? emptySubject(), catalogOf(s.slug)));
  const percent = pct(tallies.reduce((a, t) => a + t.done, 0), tallies.reduce((a, t) => a + t.total, 0));
  const label = open ? open.title : "Semua mata kuliah";

  return (
    <header className="no-print">
      <div className="border-b-2 border-ink bg-sheet">
        <div className="wrap flex flex-wrap items-stretch md:flex-nowrap">
          <Link to="/" className="group mr-auto flex items-center gap-3 py-3 pr-5" aria-label="Studia, ke beranda">
            <img src="/studia-light.png" alt="" width={44} height={44} className="size-11 transition-transform group-hover:-rotate-6" />
            <span className="font-display text-[27px] font-extrabold leading-none tracking-tight">Studia</span>
          </Link>

          <div className={`${cell} order-last w-full border-t-2 md:order-none md:w-auto md:border-t-0`}>
            <nav aria-label="Utama" className="flex w-full self-stretch md:w-auto">
              {NAV.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.end}
                  className={({ isActive }) =>
                    `flex flex-1 items-center justify-center border-b-4 px-5 text-[14px] font-bold transition-colors md:flex-none ${
                      isActive ? "border-tang bg-teal-soft" : "border-transparent hover:bg-paper"
                    }`
                  }
                >
                  {item.label}
                </NavLink>
              ))}
            </nav>
          </div>

          <div className={`${cell} hidden gap-3 px-5 md:flex`} role="group" aria-label={`Progres ${label}: ${percent} persen`}>
            <div className="leading-none">
              <p className="text-[11.5px] text-muted">Progres</p>
              <p className="mt-1 max-w-[9rem] truncate text-[13px] font-bold">{label}</p>
            </div>
            <div className="h-3 w-24 overflow-hidden rounded-full border-2 border-ink bg-white">
              <div className="h-full bg-tang" style={{ width: `${percent}%` }} />
            </div>
            <span className="min-w-[2.75rem] text-right font-mono text-[14px] font-bold">{percent}%</span>
          </div>

          <div className={`${cell} py-3 pl-5`}>
            <button type="button" className="btn btn-primary" onClick={() => setDataOpen(true)}>Data</button>
          </div>
        </div>
      </div>

      {open && (
        <div className="border-b-2 border-ink bg-teal-deep text-white">
          <div className="wrap flex items-center justify-between gap-4 py-2 text-[13.5px]">
            <p className="flex min-w-0 items-center gap-2">
              <Link to="/" className="shrink-0 text-white/80 underline-offset-2 hover:text-white hover:underline">Perpustakaan</Link>
              <span aria-hidden="true" className="text-white/50">/</span>
              <span className="truncate font-bold">{open.title}</span>
            </p>
            <p className="hidden shrink-0 text-white/85 sm:block">{open.stats.materi} bab, {open.stats.soal} soal</p>
          </div>
        </div>
      )}
      <DataDialog open={dataOpen} onClose={() => setDataOpen(false)} />
    </header>
  );
}
