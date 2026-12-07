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
  { to: "/progres", label: "Progres", end: false },
] as const;

export function Header() {
  const { subject: slug } = useParams();
  const file = useProgressFile();
  const [dataOpen, setDataOpen] = useState(false);
  const current = slug ? findSubject(slug) : undefined;
  const scope = current ? [current] : subjects.filter((s) => s.status === "ready");
  const tallies = scope.map((s) => subjectTally(file.subjects[s.slug] ?? emptySubject(), catalogOf(s.slug)));
  const percent = pct(tallies.reduce((a, t) => a + t.done, 0), tallies.reduce((a, t) => a + t.total, 0));
  const label = current && current.status === "ready" ? current.title : "Semua mata kuliah";

  return (
    <header>
      <div className="border-b-2 border-ink bg-sheet">
        <div className="wrap grid grid-cols-[1fr_auto] items-center gap-x-4 gap-y-3 py-3 md:grid-cols-[1fr_auto_1fr]">
          <Link to="/" className="group col-start-1 row-start-1 flex items-center gap-3 justify-self-start" aria-label="Studia, ke beranda">
            <img src="/studia-light.png" alt="" width={44} height={44} className="size-11 transition-transform group-hover:-rotate-6" />
            <span className="leading-none">
              <span className="block font-display text-[26px] font-extrabold tracking-tight">Studia</span>
              <span className="mt-1 hidden text-[11.5px] text-muted sm:block">Materi masuk, latihan jalan.</span>
            </span>
          </Link>

          <nav aria-label="Utama" className="col-span-2 row-start-2 flex items-stretch gap-1 rounded-lg border-2 border-ink bg-paper p-1 md:col-span-1 md:col-start-2 md:row-start-1">
            {NAV.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                className={({ isActive }) =>
                  `flex flex-1 items-center justify-center rounded-md px-4 py-1.5 text-[13px] font-bold transition-colors sm:flex-none ${
                    isActive ? "bg-teal-deep text-white" : "hover:bg-teal-soft"
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          <div className="col-start-2 row-start-1 flex items-center gap-3 justify-self-end md:col-start-3">
            <div className="hidden items-center gap-3 rounded-lg border-2 border-ink bg-paper p-1 pl-3 md:flex" role="group" aria-label={`Progres ${label}: ${percent} persen`}>
              <div>
                <p className="font-mono text-[10.5px] uppercase leading-none tracking-widest text-muted">Progres</p>
                <p className="mt-1 max-w-[9rem] truncate text-[12.5px] font-bold leading-none">{label}</p>
              </div>
              <div className="h-2.5 w-20 overflow-hidden rounded-full border-2 border-ink bg-white">
                <div className="h-full bg-tang" style={{ width: `${percent}%` }} />
              </div>
              <span className="w-9 text-right font-mono text-[13px] font-bold">{percent}%</span>
            </div>
            <button type="button" className="btn btn-primary" onClick={() => setDataOpen(true)}>Data</button>
          </div>
        </div>
      </div>
      <div className="binding" aria-hidden="true" />
      <DataDialog open={dataOpen} onClose={() => setDataOpen(false)} />
    </header>
  );
}
