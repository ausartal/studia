import { useId, useRef, useState, type KeyboardEvent } from "react";
import { Code } from "./Code.tsx";
import { CopyButton } from "./CopyButton.tsx";

export interface ViewerFile { file: string; code: string }

/** Penampil berkas bertab: satu tab per berkas Java, dengan tombol salin. */
export function FileViewer({ files, title }: { files: readonly ViewerFile[]; title?: string }) {
  const [active, setActive] = useState(0);
  const base = useId();
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const current = files[Math.min(active, files.length - 1)];
  if (!current) return null;

  function onKey(e: KeyboardEvent) {
    const step = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
    if (!step) return;
    e.preventDefault();
    const next = (active + step + files.length) % files.length;
    setActive(next);
    tabs.current[next]?.focus();
  }

  return (
    <div className="overflow-hidden rounded-xl border-2 border-ink bg-white">
      <div className="flex items-end gap-2 border-b-2 border-ink bg-teal-soft pr-2 pt-2">
        <div role="tablist" aria-label={title ?? "Berkas"} className="flex min-w-0 flex-1 gap-1 overflow-x-auto overflow-y-hidden px-2" onKeyDown={onKey}>
          {files.map((f, i) => (
            <button
              key={f.file}
              ref={(el) => { tabs.current[i] = el; }}
              role="tab"
              id={`${base}-t${i}`}
              aria-selected={i === active}
              aria-controls={`${base}-p`}
              tabIndex={i === active ? 0 : -1}
              onClick={() => setActive(i)}
              className={`-mb-[2px] shrink-0 rounded-t-lg border-2 border-b-0 border-ink px-3 py-1.5 font-mono text-[12px] ${i === active ? "bg-white font-bold" : "bg-teal-soft hover:bg-white/70"}`}
            >
              {f.file}
            </button>
          ))}
        </div>
        <div className="mb-1.5 shrink-0"><CopyButton text={current.code} /></div>
      </div>
      <div role="tabpanel" id={`${base}-p`} aria-labelledby={`${base}-t${active}`}>
        <Code code={current.code} label={current.file} />
      </div>
    </div>
  );
}
