const MAIL = "works.scripta@gmail.com";

export function ContributeNote() {
  return (
    <section className="wrap py-14">
      <div className="note max-w-2xl">
        <p className="font-display text-[20px] font-bold">Punya mata kuliah yang mau dimasukkan?</p>
        <p className="mt-1 text-[14.5px] leading-relaxed">
          Kirim materinya ke SCRIPTA, nanti kami susun jadi bab, latihan, dan simulasi ujian.{" "}
          <a className="font-bold underline hover:text-teal-deep" href={`mailto:${MAIL}?subject=${encodeURIComponent("Materi untuk Studia")}`}>
            {MAIL}
          </a>
        </p>
      </div>
    </section>
  );
}
