import type { ReactNode } from "react";

export function PageHeader({ eyebrow, title, children }: { eyebrow?: string; title: string; children?: ReactNode }) {
  return (
    <header className="mb-7">
      {eyebrow && <p className="eyebrow">{eyebrow}</p>}
      <h1 className="mt-3 font-display text-[34px] font-extrabold leading-[1.1] tracking-tight sm:text-[42px]">{title}</h1>
      {children && <div className="mt-3 max-w-2xl text-[15.5px] leading-relaxed text-muted">{children}</div>}
    </header>
  );
}
