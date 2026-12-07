import { useState, type FormEvent } from "react";

const MAIL = "works.scripta@gmail.com";

const field = "mt-1 w-full rounded-lg border-2 border-ink bg-white px-3 py-2 text-[14.5px] placeholder:text-muted/70";

/** Formulir ringan: tidak ada server, jadi "Kirim" membuka aplikasi email dengan isi yang sudah terisi. */
export function ContributeNote() {
  const [course, setCourse] = useState("");
  const [from, setFrom] = useState("");
  const [note, setNote] = useState("");

  function send(e: FormEvent) {
    e.preventDefault();
    const subject = `Materi untuk Studia: ${course.trim() || "mata kuliah baru"}`;
    const body = `Mata kuliah: ${course.trim()}\nEmail saya: ${from.trim()}\n\n${note.trim()}`;
    window.location.href = `mailto:${MAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  }

  return (
    <section aria-labelledby="kontribusi-judul" className="wrap py-14">
      <div className="card grid overflow-hidden lg:grid-cols-[0.9fr_1.1fr]">
        <div className="border-b-2 border-ink bg-teal-deep p-7 text-white lg:border-b-0 lg:border-r-2 lg:p-9">
          <h2 id="kontribusi-judul" className="font-display text-[30px] font-bold leading-tight">
            Punya mata kuliah yang mau dimasukkan?
          </h2>
          <p className="mt-3 max-w-md text-[15.5px] leading-relaxed text-white/90">
            Kirim materinya ke SCRIPTA, nanti kami susun jadi bab, latihan, dan simulasi ujian. Saran untuk Studia juga kami baca.
          </p>
          <ul className="mt-6 space-y-2 text-[14.5px]">
            {["Materi dirapikan jadi bab ringkas", "Soal dibuat bertingkat, lengkap dengan pembahasan", "Gratis untuk mahasiswa"].map((t) => (
              <li key={t} className="flex gap-2"><span className="text-tang" aria-hidden="true">&#10003;</span>{t}</li>
            ))}
          </ul>
          <p className="mt-7 border-t-2 border-white/25 pt-4 font-mono text-[13px]">{MAIL}</p>
        </div>

        <form onSubmit={send} className="space-y-4 p-7 lg:p-9">
          <label className="block text-[13.5px] font-bold">
            Mata kuliah atau topik
            <input className={field} value={course} onChange={(e) => setCourse(e.target.value)} placeholder="Contoh: Basis Data" required />
          </label>
          <label className="block text-[13.5px] font-bold">
            Email kamu
            <input className={field} type="email" value={from} onChange={(e) => setFrom(e.target.value)} placeholder="nama@email.com" />
          </label>
          <label className="block text-[13.5px] font-bold">
            Pesan atau saran
            <textarea className={`${field} min-h-28 resize-y`} value={note} onChange={(e) => setNote(e.target.value)} placeholder="Ceritakan materi yang kamu punya, atau apa yang bisa Studia perbaiki." />
          </label>
          <div className="flex flex-wrap items-center gap-3">
            <button type="submit" className="btn btn-primary px-5 py-2.5 text-[14px]">Kirim lewat email</button>
            <p className="text-[12.5px] text-muted">Aplikasi emailmu akan terbuka dengan isi di atas.</p>
          </div>
        </form>
      </div>
    </section>
  );
}
