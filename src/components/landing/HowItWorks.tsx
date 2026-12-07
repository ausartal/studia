const STEPS = [
  { title: "Baca", text: "Materi dipecah per bab, ringkas, lengkap dengan contoh dan diagram. Ada kamus untuk istilah yang sering lupa." },
  { title: "Latih", text: "Pilihan ganda bertingkat, isian, esai, ngoding, dan refactoring. Kunci tersembunyi sampai kamu membukanya." },
  { title: "Uji", text: "Simulasi ujian dengan timer dan riwayat nilai, supaya kamu tahu sudah siap atau belum." },
] as const;

export function HowItWorks() {
  return (
    <section aria-labelledby="cara-judul" className="border-y-2 border-ink bg-sheet">
      <div className="wrap py-14">
        <h2 id="cara-judul" className="font-display text-[34px] font-bold leading-tight">Tiga langkah, urut.</h2>
        <ol className="mt-8 grid border-2 border-ink md:grid-cols-3 md:divide-x-2 md:divide-ink max-md:divide-y-2 max-md:divide-ink">
          {STEPS.map((s, i) => (
            <li key={s.title} className="p-6">
              <div className="flex items-center gap-3">
                <span className="grid size-8 place-items-center rounded-md border-2 border-ink bg-tang font-display text-[17px] font-extrabold" aria-hidden="true">{i + 1}</span>
                <h3 className="font-display text-[24px] font-bold">{s.title}</h3>
              </div>
              <p className="mt-3 text-[15px] leading-relaxed">{s.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
