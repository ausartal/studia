import { PageHeader } from "../components/PageHeader.tsx";

export function TentangPage() {
  return (
    <section className="mx-auto max-w-3xl px-5 py-10">
      <PageHeader eyebrow="Tentang" title="Apa itu Studia?" />
      <div className="prose-studia">
        <p>Studia adalah perpustakaan belajar dari SCRIPTA Team. Tiap mata kuliah punya materi ringkas, latihan bertingkat, dan simulasi ujian dalam satu tempat.</p>
        <h2>Tanpa akun, tanpa server</h2>
        <p>Studia berupa situs statis. Progresmu tersimpan di browser perangkat ini, bukan di server. Kamu bisa mengekspor dan mengimpornya lewat tombol Data di kanan atas.</p>
        <h2>Materi</h2>
        <p>Materi disusun ringkas dengan kata sendiri dari bahan kuliah, untuk belajar pribadi dan bersama teman. Kalau menemukan kesalahan di materi atau kunci, kabari kami lewat email di bawah.</p>
        <h2>Hubungi kami</h2>
        <p>Ide mata kuliah baru, koreksi, atau project lain: <a href="mailto:works.scripta@gmail.com">works.scripta@gmail.com</a>. Situs kami: <a href="https://scripta.web.id" target="_blank" rel="noopener noreferrer">scripta.web.id</a>.</p>
      </div>
    </section>
  );
}
