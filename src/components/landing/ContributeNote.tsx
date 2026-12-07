const MAIL = "works.scripta@gmail.com";

export function ContributeNote() {
  return (
    <section className="wrap py-12">
      <div className="note flex flex-wrap items-center justify-between gap-x-6 gap-y-3">
        <p className="text-[15px] leading-snug">
          <strong className="font-display text-[18px]">Punya mata kuliah yang mau dimasukkan?</strong>{" "}
          Kirim materinya ke SCRIPTA, kami susun jadi bab dan latihan.
        </p>
        <a className="btn btn-outline" href={`mailto:${MAIL}?subject=${encodeURIComponent("Materi untuk Studia")}`}>
          Kirim email
        </a>
      </div>
    </section>
  );
}
