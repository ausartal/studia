import { Suspense } from "react";
import { NavLink, Outlet, useParams } from "react-router";
import { findSubject } from "../content/subjects.ts";
import { catalogOf } from "../content/catalog.ts";
import { useSubjectProgress } from "../progress/hooks.ts";
import { NotFoundPage } from "../pages/NotFoundPage.tsx";
import { ComingSoonPage } from "../pages/ComingSoonPage.tsx";
import { groupNav, navCount, navFor } from "./nav.ts";
import type { SubjectContext } from "./context.ts";

export function SubjectLayout() {
  const { subject: slug = "" } = useParams();
  const subject = findSubject(slug);
  const progress = useSubjectProgress(slug);
  if (!subject) return <NotFoundPage />;
  if (subject.status === "soon") return <ComingSoonPage subject={subject} />;

  const entry = catalogOf(slug);
  const groups = groupNav(navFor(subject));
  const linkCls = ({ isActive }: { isActive: boolean }) =>
    `flex items-center justify-between gap-2 rounded-lg px-3 py-2 text-[14px] font-semibold whitespace-nowrap ${isActive ? "bg-teal-deep text-white" : "hover:bg-teal-soft"}`;
  const ctx: SubjectContext = { subject };

  return (
    <div className="wrap grid gap-6 py-8 lg:grid-cols-[230px_1fr]">
      <nav aria-label={`Bagian ${subject.title}`} className="no-print lg:sticky lg:top-4 lg:self-start">
        <p className="eyebrow mb-3">{subject.title}</p>
        <div className="flex gap-1 overflow-x-auto pb-2 lg:flex-col lg:overflow-visible lg:pb-0">
          <NavLink to={`/${slug}`} end className={linkCls}>Beranda</NavLink>
          {groups.map((g) => (
            <div key={g.group} className="contents lg:block lg:pt-3">
              <p className="hidden px-3 pb-1 font-mono text-[11px] uppercase tracking-widest text-muted lg:block">{g.group}</p>
              {g.items.map((it) => {
                const c = navCount(it.feature, progress, entry);
                return (
                  <NavLink key={it.to} to={`/${slug}/${it.to}`} className={linkCls}>
                    <span>{it.label}</span>
                    {c && c.total > 0 && <span className="font-mono text-[11px] opacity-80">{c.done}/{c.total}</span>}
                  </NavLink>
                );
              })}
            </div>
          ))}
        </div>
      </nav>
      <div className="min-w-0">
        <Suspense fallback={<p role="status" className="py-10 text-center text-muted">Memuat...</p>}>
          <Outlet context={ctx} />
        </Suspense>
      </div>
    </div>
  );
}
