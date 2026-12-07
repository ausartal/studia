import { useState } from "react";

export function CopyButton({ text, label = "Salin" }: { text: string; label?: string }) {
  const [done, setDone] = useState(false);
  async function copy() {
    try {
      await navigator.clipboard.writeText(text);
      setDone(true);
      setTimeout(() => setDone(false), 1500);
    } catch { /* clipboard tidak tersedia */ }
  }
  return (
    <button type="button" className="btn btn-outline !px-2.5 !py-1 !text-[12px]" onClick={copy}>
      <span aria-live="polite">{done ? "Tersalin" : label}</span>
    </button>
  );
}
