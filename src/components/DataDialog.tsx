import { useEffect, useRef, useState } from "react";
import { progressStore } from "../progress/store.ts";

/** Dialog "Data": ekspor, impor (divalidasi dulu), dan hapus semua progres. */
export function DataDialog({ open, onClose }: { open: boolean; onClose: () => void }) {
  const ref = useRef<HTMLDialogElement>(null);
  const [message, setMessage] = useState<{ tone: "ok" | "error"; text: string } | null>(null);
  const [confirming, setConfirming] = useState(false);

  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (open && !d.open) d.showModal();
    if (!open && d.open) d.close();
    if (open) { setMessage(null); setConfirming(false); }
  }, [open]);

  function exportFile() {
    const blob = new Blob([progressStore.exportJson()], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `studia-progres-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
    setMessage({ tone: "ok", text: "Berkas progres diunduh." });
  }

  async function importFile(file: File | undefined) {
    if (!file) return;
    const result = progressStore.importJson(await file.text());
    setMessage(result.ok ? { tone: "ok", text: "Progres berhasil diimpor." } : { tone: "error", text: result.error });
  }

  return (
    <dialog
      ref={ref}
      onClose={onClose}
      onClick={(e) => { if (e.target === ref.current) onClose(); }}
      aria-labelledby="data-title"
      className="m-auto w-[min(480px,94vw)] rounded-[12px] border-2 border-ink bg-sheet p-0 text-ink shadow-[7px_7px_0_var(--color-teal)] backdrop:bg-ink/60"
    >
      <div className="space-y-5 p-6">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="eyebrow">Data</p>
            <h2 id="data-title" className="mt-2 font-display text-[24px] font-bold">Progres di perangkatmu</h2>
          </div>
          <button type="button" className="btn btn-ghost" onClick={onClose} aria-label="Tutup">Tutup</button>
        </div>
        <p className="text-[14px] leading-relaxed text-muted">
          Semua progres tersimpan di browser ini saja. Ekspor untuk cadangan atau pindah perangkat.
        </p>

        <div className="flex flex-wrap gap-2">
          <button type="button" className="btn btn-teal" onClick={exportFile}>Ekspor JSON</button>
          <label className="btn btn-outline cursor-pointer has-[:focus-visible]:outline has-[:focus-visible]:outline-[3px] has-[:focus-visible]:outline-tang">
            Impor JSON
            <input type="file" accept="application/json,.json" className="sr-only" onChange={(e) => { void importFile(e.target.files?.[0]); e.target.value = ""; }} />
          </label>
        </div>

        <div className="border-t-2 border-dashed border-line pt-4">
          {confirming ? (
            <div className="note">
              <p className="text-[14px] font-bold">Hapus semua progres?</p>
              <p className="mt-1 text-[13.5px]">Semua mata kuliah ikut terhapus dan tidak bisa dibatalkan.</p>
              <div className="mt-3 flex gap-2">
                <button type="button" className="btn btn-danger" onClick={() => { progressStore.reset(); setConfirming(false); setMessage({ tone: "ok", text: "Semua progres dihapus." }); }}>Ya, hapus</button>
                <button type="button" className="btn btn-outline" onClick={() => setConfirming(false)}>Batal</button>
              </div>
            </div>
          ) : (
            <button type="button" className="btn btn-danger" onClick={() => setConfirming(true)}>Hapus semua progres</button>
          )}
        </div>

        <p role="status" className={`min-h-5 text-[13.5px] font-bold ${message?.tone === "error" ? "text-brick" : "text-leaf"}`}>{message?.text}</p>
      </div>
    </dialog>
  );
}
