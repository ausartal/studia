const MAIL = "works.scripta@gmail.com";

export function ContributeNote() {
  return (
    <section className="wrap py-16">
      <div className="note flex flex-wrap items-center justify-between gap-x-8 gap-y-4 !px-6 !py-5">
        <div className="max-w-xl">
          <p className="font-display text-[22px] font-bold leading-tight">Punya mata kuliah yang mau dimasukkan?</p>
          <p className="mt-1 text-[14.5px] leading-relaxed">
            Kirim materinya ke SCRIPTA, nanti kami susun jadi bab, latihan, dan simulasi ujian.
          </p>
        </div>
        <a className="btn btn-outline px-5 py-2.5 text-[14px]" href={`mailto:${MAIL}?subject=${encodeURIComponent("Materi untuk Studia")}`}>
          Kirim lewat email
        </a>
      </div>
    </section>
  );
}
