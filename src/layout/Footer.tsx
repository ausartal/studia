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
          <img src="/scripta.png" alt="" width={32} height={32} className="size-8 object-contain drop-shadow-[0_1px_1.5px_rgba(11,37,69,0.7)]" />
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
