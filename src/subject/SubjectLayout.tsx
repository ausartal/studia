import { Suspense } from "react";
import { Navigate, NavLink, Outlet, useLocation, useParams } from "react-router";
import { findSubject } from "../content/subjects.ts";
import { catalogOf } from "../content/catalog.ts";
import { useSubjectProgress } from "../progress/hooks.ts";
import { NotFoundPage } from "../pages/NotFoundPage.tsx";
import { ComingSoonPage } from "../pages/ComingSoonPage.tsx";
import { groupNav, navCount, navFor } from "./nav.ts";
import type { SubjectContext } from "./context.ts";

export function SubjectLayout() {
  const { subject: segment = "" } = useParams();
  const { pathname, search, hash } = useLocation();
  const subject = findSubject(segment);
  const slug = subject?.slug ?? "";
  const progress = useSubjectProgress(slug);
  if (!subject) return <NotFoundPage />;
  // Alamat lama (/clean-code, /sqa) dan salah huruf (/Cleancode) dialihkan ke bentuk kanonis.
  if (segment !== subject.path) {
    return <Navigate to={{ pathname: pathname.replace(/^\/[^/]+/, `/${subject.path}`), search, hash }} replace />;
  }
  if (subject.status === "soon") return <ComingSoonPage subject={subject} />;

  const entry = catalogOf(slug);
  const groups = groupNav(navFor(subject));
  const linkCls = ({ isActive }: { isActive: boolean }) =>
    `flex items-center justify-between gap-2 rounded-lg px-3 py-2 text-[14px] font-semibold whitespace-nowrap ${isActive ? "bg-teal-deep text-white" : "hover:bg-teal-soft"}`;
  const ctx: SubjectContext = { subject };

  return (
    <div className="wrap grid gap-6 py-8 lg:grid-cols-[250px_1fr]">
      <nav
        aria-label={`Bagian ${subject.title}`}
        className="no-print overflow-hidden rounded-xl border-2 border-ink bg-sheet shadow-[5px_5px_0_var(--color-teal)] lg:sticky lg:top-4 lg:self-start"
      >
        <div className="flex items-center gap-3 border-b-2 border-ink bg-teal-soft px-4 py-3">
          <span className="mark !size-10 !rounded-lg !text-[15px] !shadow-none" aria-hidden="true">{subject.mark}</span>
          <p className="font-display text-[19px] font-bold leading-tight">{subject.title}</p>
        </div>
        <div className="flex gap-1 overflow-x-auto p-2 lg:flex-col lg:overflow-visible">
          <NavLink to={`/${subject.path}`} end className={linkCls}>Beranda</NavLink>
          {groups.map((g) => (
            <div key={g.group} className="contents lg:mt-2 lg:block lg:border-t-2 lg:border-dashed lg:border-line lg:pt-2">
              <p className="hidden px-3 pb-1 pt-1 text-[12.5px] font-bold text-muted lg:block">{g.group}</p>
              {g.items.map((it) => {
                const c = navCount(it.feature, progress, entry);
                return (
                  <NavLink key={it.to} to={`/${subject.path}/${it.to}`} className={linkCls}>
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
