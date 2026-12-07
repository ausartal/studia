export function Footer() {
  return (
    <footer className="no-print">
      <div className="wrap flex flex-wrap items-center justify-center gap-x-4 gap-y-2 py-6 text-[13px] text-muted">
        <a
          href="https://scripta.web.id"
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-2 hover:text-ink"
          aria-label="SCRIPTA Team, buka scripta.web.id"
        >
          <span className="grid size-9 place-items-center rounded-lg border-2 border-ink bg-white shadow-[2px_2px_0_var(--color-ink)]">
            <img src="/scripta.png" alt="" width={28} height={28} className="size-6 object-contain" />
          </span>
          <span>Dibuat oleh <strong className="font-semibold text-ink">SCRIPTA Team</strong></span>
        </a>
        <span aria-hidden="true">·</span>
        <a className="underline hover:text-teal-deep" href="https://scripta.web.id" target="_blank" rel="noopener noreferrer">scripta.web.id</a>
        <span aria-hidden="true">·</span>
        <a className="underline hover:text-teal-deep" href="mailto:works.scripta@gmail.com">works.scripta@gmail.com</a>
      </div>
    </footer>
  );
}
