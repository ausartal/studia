import { useCallback, useEffect, useMemo, useState } from "react";
import { Link } from "react-router";
import { Async } from "../components/Async.tsx";
import { PageHeader } from "../components/PageHeader.tsx";
import { useContent } from "../content/loaders.ts";
import type { Isian, Kamus } from "../content/schema.ts";
import { subjectUrl } from "../content/subjects.ts";
import { progress, useSubjectProgress } from "../progress/hooks.ts";
import { useSubject } from "../subject/context.ts";
import { buildCards, filterDeck, orderDeck, KAMUS_TOPIC } from "./cards.ts";
import { TopicChips } from "./ui.tsx";

function Deck({ slug, isian, kamus }: { slug: string; isian: Isian[]; kamus: Kamus[] }) {
  const p = useSubjectProgress(slug);
  const cards = useMemo(() => buildCards(isian, kamus), [isian, kamus]);
  const topics = useMemo(() => [...new Set(cards.map((c) => c.topik))], [cards]);
  const [topic, setTopic] = useState("Semua");
  const [onlyNew, setOnlyNew] = useState(false);
  const [order, setOrder] = useState<string[]>(() => orderDeck(cards, false));
  const [pos, setPos] = useState(0);
  const [flip, setFlip] = useState(false);
  const byId = useMemo(() => new Map(cards.map((c) => [c.id, c])), [cards]);

  const rebuild = useCallback((shuffled: boolean, t = topic, only = onlyNew) => {
    setOrder(orderDeck(filterDeck(cards, t, only, p.kartu), shuffled));
    setPos(0); setFlip(false);
  }, [cards, topic, onlyNew, p.kartu]);

  const card = byId.get(order[pos] ?? "");
  const mark = useCallback((v: "known" | "again") => {
    if (!card) return;
    progress.setCard(slug, card.id, v);
    setPos((x) => (order.length ? (x + 1) % order.length : 0)); setFlip(false);
  }, [card, slug, order.length]);

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      const t = e.target as HTMLElement;
      if (t.tagName === "INPUT" || t.tagName === "BUTTON" && e.key === " ") return;
      if (e.key === " ") { e.preventDefault(); setFlip((f) => !f); }
      else if (e.key === "ArrowRight") mark("known");
      else if (e.key === "ArrowLeft") mark("again");
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [mark]);

  return (
    <div className="space-y-5">
      <TopicChips topics={topics} value={topic} onChange={(t) => { setTopic(t); rebuild(false, t); }} />
      <div className="flex flex-wrap items-center gap-4 text-[13.5px]">
        <label className="flex items-center gap-2"><input type="checkbox" className="size-4 accent-teal-deep" checked={onlyNew} onChange={(e) => { setOnlyNew(e.target.checked); rebuild(false, topic, e.target.checked); }} />hanya yang belum hafal</label>
        <span className="ml-auto font-mono text-[12.5px] text-muted" role="status">{order.length ? `Kartu ${pos + 1} dari ${order.length}` : ""}</span>
      </div>

      {card ? (
        <>
          <button type="button" onClick={() => setFlip((f) => !f)} aria-label={flip ? "Balik ke depan kartu" : "Balik kartu untuk melihat jawaban"}
            className={`card grid min-h-64 w-full place-items-center p-8 text-center ${flip ? "!bg-teal-soft" : ""}`}>
            <span className="block">
              <span className="eyebrow">{flip ? "Jawaban" : card.topik}{p.kartu[card.id] === "known" ? " · hafal" : ""}</span>
              <span className="mt-4 block font-display text-[24px] font-bold leading-snug">{flip ? card.back : card.front}</span>
              <span className="mt-3 block text-[14px] text-muted">{flip ? card.note : "Ketuk untuk membalik"}</span>
            </span>
          </button>
          <div className="flex flex-wrap items-center gap-3">
            <button type="button" className="btn btn-outline" onClick={() => { setPos((x) => (x - 1 + order.length) % order.length); setFlip(false); }}>← Sebelumnya</button>
            <button type="button" className="btn btn-outline" onClick={() => rebuild(true)}>Acak</button>
            <span className="ml-auto flex gap-3">
              <button type="button" className="btn btn-danger" onClick={() => mark("again")}>Belum</button>
              <button type="button" className="btn btn-teal" onClick={() => mark("known")}>Hafal</button>
            </span>
          </div>
          <p className="text-[12.5px] text-muted"><kbd>Spasi</kbd> balik kartu · <kbd>→</kbd> hafal · <kbd>←</kbd> belum</p>
        </>
      ) : <p className="note">Tidak ada kartu di filter ini. Semua sudah hafal, atau pilih topik lain.</p>}
      <p className="text-[13px] text-muted">Kartu {KAMUS_TOPIC.toLowerCase()} berasal dari <Link className="font-bold text-teal-deep underline" to={`${subjectUrl(slug)}/kamus`}>kamus</Link>; sisanya dari soal isian.</p>
    </div>
  );
}

export default function KartuPage() {
  const { subject } = useSubject();
  const isian = useContent(subject.slug, "isian");
  const kamus = useContent(subject.slug, "kamus");
  return (
    <>
      <PageHeader eyebrow="Belajar" title="Kartu kilat">Baca bagian depan, tebak jawabannya, lalu balik kartu. Tandai Hafal atau Belum supaya kartu yang sulit muncul lagi.</PageHeader>
      <Async state={isian}>{(i) => <Async state={kamus}>{(k) => <Deck slug={subject.slug} isian={i} kamus={k} />}</Async>}</Async>
    </>
  );
}
