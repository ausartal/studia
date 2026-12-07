const STEPS = [
  { title: "Baca", text: "Materi dipecah per bab, ringkas, lengkap dengan contoh kode dan diagram. Ada kamus untuk istilah yang sering lupa." },
  { title: "Latih", text: "Pilihan ganda, isian, ngoding, refactoring, dan class diagram. Kunci tersembunyi sampai kamu menekan tombolnya." },
  { title: "Uji", text: "Simulasi ujian dengan timer dan riwayat nilai, jadi kamu tahu sudah siap atau belum." },
] as const;

export function HowItWorks() {
  return (
    <section aria-labelledby="cara-judul" className="border-y-2 border-ink bg-white/60">
      <div className="wrap py-14">
        <p className="eyebrow">Cara kerja</p>
        <h2 id="cara-judul" className="mt-3 font-display text-[34px] font-bold leading-tight">
          Baca dulu, latih, baru uji.
        </h2>
        <ol className="mt-12 grid gap-9 md:grid-cols-3">
          {STEPS.map((s, i) => (
            <li key={s.title} className="card relative p-6 pt-8">
              <span className="step-no" aria-hidden="true">{i + 1}</span>
              <h3 className="font-display text-[22px] font-bold">{s.title}</h3>
              <p className="mt-1 text-[14.5px] leading-relaxed">{s.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
