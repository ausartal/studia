import { useState } from "react";
import { Mermaid } from "../components/Mermaid.tsx";
import { PageHeader } from "../components/PageHeader.tsx";
import { renderMermaid } from "../lib/mermaid.ts";

const TEMPLATES: Record<string, string> = {
  Pewarisan: "classDiagram\n    class Hewan {\n        <<abstract>>\n        -String nama\n        +suara()* String\n    }\n    class Kucing {\n        +suara() String\n    }\n    class Anjing {\n        +suara() String\n    }\n    Hewan <|-- Kucing\n    Hewan <|-- Anjing",
  Interface: "classDiagram\n    class Pembayaran {\n        <<interface>>\n        +bayar(int) void\n    }\n    class Tunai\n    class Kartu\n    Pembayaran <|.. Tunai\n    Pembayaran <|.. Kartu\n    Kasir ..> Pembayaran",
  Relasi: 'classDiagram\n    class Order\n    class OrderLine\n    class Customer\n    class Tim\n    class Pemain\n    Customer "1" --> "*" Order\n    Order "1" *-- "1..*" OrderLine\n    Tim "1" o-- "*" Pemain',
  "Enum dan record": "classDiagram\n    class Status {\n        <<enumeration>>\n        BARU\n        SELESAI\n    }\n    class Titik {\n        <<record>>\n        int x\n        int y\n    }\n    class Tugas {\n        -String judul\n        -Status status\n    }\n    Tugas --> Status\n    Tugas --> Titik",
};

const CHEAT: [string, string, string][] = [
  ["Pewarisan", "A <|-- B", "B turunan A"],
  ["Implementasi interface", "A <|.. B", "B implements A"],
  ["Asosiasi", "A --> B", "A menyimpan B"],
  ["Dependensi", "A ..> B", "A hanya memakai B"],
  ["Agregasi", "A o-- B", "B bisa hidup tanpa A"],
  ["Komposisi", "A *-- B", "B ikut hilang dengan A"],
  ["Multiplicity", 'A "1" --> "*" B', "satu A banyak B"],
  ["Stereotip", "<<interface>>  <<abstract>>  <<enumeration>>  <<record>>", "di dalam kelas"],
  ["Visibilitas", "+ public   - private   # protected", "sebelum nama"],
  ["Method abstrak", "+hitung()* int", "tanda * di akhir"],
];

const KEY = "studia:playground";
const initial = () => { try { return sessionStorage.getItem(KEY) ?? TEMPLATES.Pewarisan!; } catch { return TEMPLATES.Pewarisan!; } };

export default function PlaygroundPage() {
  const [src, setSrc] = useState(initial);
  const [error, setError] = useState("");

  function change(v: string) {
    setSrc(v);
    try { sessionStorage.setItem(KEY, v); } catch { /* abaikan */ }
  }

  async function download() {
    try {
      const svg = await renderMermaid(src);
      const url = URL.createObjectURL(new Blob([svg], { type: "image/svg+xml" }));
      const a = document.createElement("a");
      a.href = url; a.download = "diagram.svg"; a.click();
      URL.revokeObjectURL(url);
      setError("");
    } catch { setError("Diagram belum valid, jadi belum bisa diunduh."); }
  }

  return (
    <>
      <PageHeader eyebrow="Alat" title="Playground diagram">Ketik kode Mermaid di kiri, hasilnya langsung tampil di kanan. Cocok untuk latihan menggambar class diagram dari kode.</PageHeader>
      <div className="mb-4 flex flex-wrap items-center gap-2">
        {Object.keys(TEMPLATES).map((t) => <button key={t} type="button" className="chip cursor-pointer" onClick={() => change(TEMPLATES[t]!)}>{t}</button>)}
        <button type="button" className="btn btn-outline ml-auto" onClick={() => void download()}>Unduh SVG</button>
      </div>
      {error && <p role="alert" className="mb-3 text-[13.5px] font-bold text-brick">{error}</p>}
      <div className="grid gap-4 lg:grid-cols-2">
        <div>
          <label htmlFor="pg-src" className="sr-only">Kode Mermaid</label>
          <textarea id="pg-src" value={src} onChange={(e) => change(e.target.value)} spellCheck={false}
            className="h-[420px] w-full resize-y rounded-xl border-2 border-ink bg-[#0f2a4a] p-4 font-mono text-[13px] leading-relaxed text-[#e8f1fa]" />
        </div>
        <Mermaid code={src} label="Hasil diagram" />
      </div>
      <details className="card mt-6 p-4">
        <summary className="cursor-pointer font-bold">Contekan sintaks</summary>
        <div className="prose-studia mt-3"><table><tbody>
          {CHEAT.map(([a, b, c]) => <tr key={a}><td>{a}</td><td><code>{b}</code></td><td>{c}</td></tr>)}
        </tbody></table></div>
      </details>
    </>
  );
}
