export function Footer() {
  return (
    <footer className="no-print mt-4 border-t-2 border-ink bg-sheet">
      <div className="wrap flex flex-wrap items-center justify-between gap-x-6 gap-y-2 py-5 text-[13.5px]">
        <p className="flex items-center gap-2.5">
          <img src="/studia-light.png" alt="" width={24} height={24} className="size-6" />
          <span><strong>Studia</strong>, dibuat oleh SCRIPTA Team</span>
        </p>
        <p className="flex flex-wrap gap-x-5 gap-y-1 text-muted">
          <a className="underline hover:text-teal-deep" href="https://scripta.web.id" target="_blank" rel="noopener noreferrer">scripta.web.id</a>
          <a className="underline hover:text-teal-deep" href="mailto:works.scripta@gmail.com">works.scripta@gmail.com</a>
        </p>
      </div>
    </footer>
  );
}
