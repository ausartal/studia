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

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    let seen = false;
    try { seen = sessionStorage.getItem(SEEN_KEY) === "1"; } catch { /* mode privat */ }
    if (!seen && !dialog.open) dialog.showModal();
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
      className="m-auto w-[min(540px,94vw)] overflow-hidden rounded-[6px] border-2 border-ink bg-sheet p-0 text-ink shadow-[7px_7px_0_var(--color-ink)] backdrop:bg-ink/60 backdrop:backdrop-blur-[2px]"
    >
      <header className="flex items-center gap-4 border-b-2 border-ink bg-navy px-5 py-4 text-sheet">
        <img src="/scripta.png" alt="" width={64} height={64} className="size-16 shrink-0 object-contain" />
        <div>
          <p className="font-mono text-[11px] uppercase tracking-widest text-lime">Dipersembahkan oleh</p>
          <h2 id="promo-title" className="font-display text-[28px] font-extrabold leading-tight">SCRIPTA Team</h2>
        </div>
      </header>

      <div className="space-y-4 px-5 py-5 text-[15.5px] leading-relaxed">
        <p>
          <strong>Studia</strong> adalah project hasil karya <strong>SCRIPTA Team</strong>, dibuat untuk membantu
          mahasiswa belajar lewat materi ringkas, kasus, dan latihan soal.
        </p>

        <div className="note">
          <p className="font-bold">Punya ide project sejenis?</p>
          <p className="mt-1 text-[14.5px]">
            Butuh website, aplikasi, atau tools yang menyelesaikan masalah nyata di kampus, organisasi, atau bisnismu?
            Ceritakan kebutuhanmu, SCRIPTA Team siap membantu mewujudkannya.
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          <a className="btn btn-primary px-4 py-2.5 text-[14px]" href={SITE} target="_blank" rel="noopener noreferrer">
            Kunjungi scripta.web.id
          </a>
          <a className="btn btn-outline px-4 py-2.5 text-[14px]" href={`mailto:${EMAIL}?subject=${encodeURIComponent(MAIL_SUBJECT)}`}>
            Hubungi kami
          </a>
        </div>

        <p className="font-mono text-[12px] text-muted">Email: {EMAIL}</p>

        <div className="text-center">
          <button type="button" className="btn btn-ghost" onClick={close} autoFocus>
            Lanjut ke Studia
          </button>
        </div>
      </div>
    </dialog>
  );
}
