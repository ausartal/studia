import { Link } from "react-router";

export function NotFoundPage() {
  return (
    <section className="wrap py-20">
      <p className="eyebrow">Galat 404</p>
      <h1 className="mt-2 font-display text-[44px] font-extrabold leading-[1.02] tracking-tight sm:text-[60px]">
        Halaman ini <span className="circled">tidak ada.</span>
      </h1>
      <p className="mt-4 max-w-md text-[15.5px] leading-relaxed">
        Alamatnya mungkin salah ketik, atau halamannya sudah dipindah.
      </p>
      <Link to="/" className="btn btn-primary mt-6 px-5 py-3 text-[15px]">Kembali ke beranda</Link>
    </section>
  );
}
