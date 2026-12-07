import { useEffect, useRef } from "react";

const SEEN_KEY = "studia:promo-seen";
const SITE = "https://scripta.web.id";
const EMAIL = "works.scripta@gmail.com";
const MAIL_SUBJECT = "Project sejenis Studia";

/**
 * Pop-up kredit SCRIPTA. Muncul sekali per sesi browser.
 * Ditutup lewat tombol, klik backdrop, atau Esc. Ketiganya menandai sesi.
 * Letakkan satu kali di root aplikasi (App.tsx).
 */
export function PromoDialog() {
  const ref = useRef<HTMLDialogElement>(null);
  const goRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    let seen = false;
    try { seen = sessionStorage.getItem(SEEN_KEY) === "1"; } catch { /* mode privat */ }
    if (!seen && !dialog.open) { dialog.showModal(); goRef.current?.focus(); }
  }, []);

  function markSeen() {
    try { sessionStorage.setItem(SEEN_KEY, "1"); } catch { /* abaikan */ }
  }

  function close() {
    markSeen();
    ref.current?.close();
  }

  return (
    <dialog
      ref={ref}
      onClose={markSeen}
      onClick={(e) => { if (e.target === ref.current) close(); }}
      aria-labelledby="promo-title"
      className="m-auto max-h-[92dvh] w-[min(520px,92vw)] overflow-y-auto rounded-xl border-2 border-ink bg-sheet p-0 text-ink shadow-[7px_7px_0_var(--color-teal)] backdrop:bg-ink/70"
    >
      <div className="relative flex items-center gap-4 border-b-2 border-ink bg-ink px-6 py-5 text-white">
        <span className="grid size-16 shrink-0 place-items-center rounded-lg border-2 border-white bg-white p-1.5">
          <img src="/scripta.png" alt="" width={64} height={64} className="size-full object-contain" />
        </span>
        <div className="min-w-0 pr-8">
          <p className="text-[13px] text-white/75">Studia dibuat oleh</p>
          <h2 id="promo-title" className="font-display text-[30px] font-extrabold leading-none">SCRIPTA Team</h2>
        </div>
        <button
          type="button"
          onClick={close}
          aria-label="Tutup"
          className="absolute right-3 top-3 grid size-8 place-items-center rounded-md text-white/80 hover:bg-white/15 hover:text-white"
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" aria-hidden="true"><path d="M5 5l14 14M19 5L5 19" /></svg>
        </button>
      </div>

      <div className="px-6 py-6">
        <p className="text-[15.5px] leading-relaxed">
          Studia dikerjakan untuk membantu mahasiswa belajar lewat materi yang ringkas, kasus, dan latihan soal bertingkat.
        </p>

        <div className="mt-5 border-l-4 border-tang bg-tang-soft px-4 py-3">
          <p className="font-display text-[18px] font-bold leading-tight">Punya ide project sejenis?</p>
          <p className="mt-1 text-[14.5px] leading-relaxed">
            Butuh website, aplikasi, atau tools untuk masalah nyata di kampus, organisasi, atau bisnismu?
            Ceritakan kebutuhanmu, SCRIPTA Team siap membantu.
          </p>
        </div>

        <div className="mt-5 flex flex-wrap gap-2">
          <a className="btn btn-primary px-4 py-2.5 text-[14px]" href={SITE} target="_blank" rel="noopener noreferrer">
            Kunjungi scripta.web.id
          </a>
          <a className="btn btn-outline px-4 py-2.5 text-[14px]" href={`mailto:${EMAIL}?subject=${encodeURIComponent(MAIL_SUBJECT)}`}>
            Hubungi kami
          </a>
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3 border-t-2 border-ink bg-paper px-6 py-3.5">
        <p className="font-mono text-[12px] text-muted">{EMAIL}</p>
        <button ref={goRef} type="button" className="btn btn-teal px-5 py-2.5 text-[14px]" onClick={close}>
          Lanjut ke Studia
        </button>
      </div>
    </dialog>
  );
}
