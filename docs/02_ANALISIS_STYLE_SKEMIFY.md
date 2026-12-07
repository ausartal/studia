# 02. Analisis gaya Skemify (acuan visual Studia)

Sumber: `https://skem.scripta.web.id/` (HTML, CSS, dan JS yang dikirim ke browser, diperiksa langsung). CSS lengkapnya disimpan di `reference/skemify/skemify-compiled.css`. Logo dan favicon ada di `reference/skemify/assets/`.

## 1. Teknologi yang dipakai Skemify

| Lapisan | Pilihan |
|---|---|
| Bundler | Vite (aset berhash di `./assets/`) |
| UI | React (JSX runtime), halaman tunggal tanpa kerangka rute |
| CSS | Tailwind CSS v4 (token lewat `--color-*` dan `--font-*` di layer `theme`), ditambah kelas komponen (`.btn`, `.chip`, `.paper-edge`) |
| State | Store kecil buatan sendiri (`useSyncExternalStore`) + `localStorage` kunci `skemify:data:v1` |
| Font | `@fontsource-variable`: Bricolage Grotesque, Hanken Grotesk, dan IBM Plex Mono (400) |
| Dialog | Elemen HTML `<dialog>` bawaan dengan `showModal()` |

Studia memakai tumpukan yang sama supaya gayanya langsung cocok dan mudah dirawat (lihat `04_KONSEP_STUDIA.md`).

## 2. Token warna (persis dari CSS)

| Token | Hex | Peran |
|---|---|---|
| `ink` | `#141f38` | Teks utama, semua garis tebal, bayangan offset |
| `navy` | `#1f3864` | Header, strip statistik, teks tautan dan tombol sekunder |
| `sun` | `#ffc000` | Aksen utama: tombol utama, sorotan judul, tab aktif, nomor langkah |
| `sun-soft` | `#fff1c2` | Latar kotak catatan, hover |
| `lime` | `#d4f700` | Aksen kecil di atas navy (label "DIPERSEMBAHKAN OLEH") |
| `paper` | `#f3efe4` | Latar halaman (krem) |
| `sheet` | `#fffdf8` | Latar kartu dan dialog (putih gading) |
| `line` / `line-soft` | `#d8d0bd` / `#e8e2d3` | Garis tipis |
| `muted` | `#5b6579` | Teks pendukung |
| `sky` / `sky-soft` | `#2a7bcc` / `#dcebf9` | Info |
| `leaf` / `leaf-soft` | `#2c9a55` / `#dff2e5` | Berhasil |
| `brick` / `brick-soft` | `#cf3b2b` / `#fbe3df` | Galat dan hapus |

Latar `body`: `paper` dengan pola titik: `radial-gradient(#1f386421 1px, transparent 1px)` ukuran `22px 22px`. Ukuran font dasar `15px`.

## 3. Tipografi

| Peran | Font | Contoh kelas |
|---|---|---|
| Judul, angka besar | **Bricolage Grotesque Variable** | `font-display text-[44px] sm:text-[60px] leading-[1.02] font-extrabold tracking-tight` (H1), `text-[32px] font-bold` (H2) |
| Isi | **Hanken Grotesk Variable** | 15 sampai 15,5 px, `leading-relaxed` |
| Label, eyebrow, angka kecil | **IBM Plex Mono** | `font-mono text-[12px] tracking-widest uppercase text-muted` |

Pola eyebrow: label mono kecil huruf besar di atas setiap H2 ("CARA KERJA", "DIPERSEMBAHKAN OLEH").

## 4. Bahasa visual (ciri khas yang harus dipertahankan)

1. **Garis tebal tinta** `border-2 border-ink` di kartu, dialog, dan nomor langkah.
2. **Bayangan offset keras tanpa blur**: kartu `shadow-[4px_4px_0_ink]`, dialog `shadow-[7px_7px_0_ink]`, tombol utama `2px 2px 0 ink`, ikon bulat `3px 3px 0 ink`.
3. **Sudut hampir tajam**: kartu dan dialog `rounded-[4px]` sampai `6px`, tombol `3px`. Pil penuh hanya untuk chip dan lencana bulat.
4. **Stabilo kuning di bawah kata judul**: elemen `absolute inset-x-[-6px] bottom-[3px] h-[0.42em] -rotate-1 bg-sun` di belakang teks.
5. **Nomor langkah bulat** menempel di sudut kartu: `-top-4 left-4 size-8 rounded-full border-2 border-ink bg-sun`.
6. **Ilustrasi digambar tangan** berupa kertas dengan wajah (maskot), bukan foto stok dan bukan gradien.
7. **Kotak catatan bergaris putus**: `border-2 border-dashed border-ink/40 bg-sun-soft/70`.
8. **Zona seret** garis putus navy dengan ikon bulat kuning.
9. **Mikro-interaksi kecil**: logo miring `-3deg` dan berputar `-6deg` saat hover, tombol turun 1px saat ditekan (`translateY(1px)`), tombol utama makin terang saat hover (`#ffcd33`).
10. **Ritme bagian halaman**: hero (2 kolom: teks dan ilustrasi), strip navy tipis dengan 3 angka besar kuning, lalu bagian terang "Cara kerja" 3 kartu, lalu bagian aksi. `max-w-6xl`, padding `px-5`.

## 5. Kerangka halaman (Skemify)

**Header:** `border-b-[3px] border-sun bg-navy text-sheet`. Kiri: logo 50px (miring) dan nama dengan sufiks kuning (`Skem` + `<span class="text-sun">ify</span>`), di bawahnya slogan kecil. Tengah: navigasi berbentuk pil `rounded-[8px] bg-black/25 p-1`, tab aktif berlatar `sun`. Kanan: kotak progres (label mono "PROGRES SKEM", bar, "0,0 / 3,0" dengan angka kuning) dan tombol "Data".

**Hero:** judul 60px dengan stabilo kuning, paragraf, dua tombol (utama kuning bergaris tinta, sekunder `btn-outline` bergaris navy tipis), baris kecil muted di bawahnya ("Tanpa akun dan tanpa unggah ke server..."). Kanan: ilustrasi kartu formulir dengan lencana bulat kuning dan maskot.

**Strip statistik:** `border-y-2 border-ink bg-navy text-sheet`, tiga kolom, angka besar kuning (font display), keterangan kecil putih di sampingnya.

**Footer:** satu baris muted: "Dibuat oleh SCRIPTA Team · scripta.web.id · works.scripta@gmail.com".

## 6. Komponen penting

```css
/* tombol */
.btn          { padding: 6px 12px; font-size: 13px; font-weight: 600; border: 1px solid transparent; border-radius: 3px; }
.btn-primary  { border-color: ink; background: sun; color: ink; box-shadow: 2px 2px 0 ink; }  /* hover: #ffcd33 */
.btn-outline  { border-color: navy/30; background: sheet; color: navy; }
.btn-ghost    { color: navy; }
.btn-danger   { color: brick; }
.btn:active:not(:disabled) { transform: translateY(1px); }
/* chip */
.chip { border: 1px solid line; background: sheet; padding: 2px 10px; border-radius: 9999px; font-size: 12.5px; }
.chip:hover { border-color: navy; background: sun-soft; }
/* fokus */
:focus-visible { outline: 2px solid navy; outline-offset: 2px; }
/* tepi kertas */
.paper-edge { box-shadow: 0 1px #141f3814, 0 8px 22px -10px #141f3859; }
@media (prefers-reduced-motion: reduce) { *,:before,:after { transition-duration: .01ms !important; animation-duration: .01ms !important; } }
```

Tombol di hero memakai ukuran lebih besar: `px-5 py-3 text-[15px]`.

## 7. Pop-up kredit SCRIPTA (wajib ada di Studia)

Perilaku Skemify yang diperiksa dari kodenya:

- Elemen `<dialog>` modal, dibuka dengan `showModal()` ketika halaman pertama kali dimuat.
- Kunci sesi: `sessionStorage["skemify:promo-seen"] = "1"` diset saat ditutup. Artinya muncul **sekali tiap sesi browser**, bukan tiap muat ulang.
- Tertutup lewat: tombol "Lanjut ke Skemify", klik di luar kotak (backdrop), atau Esc. Ketiganya mengisi kunci sesi.
- Data identitas: tim "SCRIPTA Team", situs `scripta.web.id` (`https://scripta.web.id`), email `works.scripta@gmail.com`, tautan `mailto:` dengan subjek "Project sejenis Skemify".

Tampilan:

```
┌──────────────────────────────────────────┐  border-2 ink, bayangan 7px 7px 0 ink, radius 6
│ [logo 64px]  DIPERSEMBAHKAN OLEH         │  header navy, garis bawah 2px ink
│              SCRIPTA Team                │  label mono lime kecil, judul display 28px ekstra-tebal
├──────────────────────────────────────────┤
│ Skemify adalah project hasil karya       │
│ SCRIPTA Team, dibuat untuk ...           │  isi 15,5px
│ ┌ - - - - - - - - - - - - - - - - - - ┐ │
│ ¦ Punya ide project sejenis?           ¦ │  kotak putus-putus, latar sun-soft
│ ¦ Butuh website, aplikasi, atau tools..¦ │
│ └ - - - - - - - - - - - - - - - - - - ┘ │
│ [ Kunjungi scripta.web.id ][ Hubungi kami ] │  tombol utama kuning + outline
│        Email: works.scripta@gmail.com    │
│              Lanjut ke Skemify           │  tombol ghost
└──────────────────────────────────────────┘  backdrop ink/60 + blur 2px, lebar min(540px, 94vw)
```

Teks Studia (pakai persis ini):

- Label: `Dipersembahkan oleh`
- Judul: `SCRIPTA Team`
- Isi: **Studia** adalah project hasil karya **SCRIPTA Team**, dibuat untuk membantu mahasiswa belajar lewat materi ringkas, kasus, dan latihan soal.
- Kotak: **Punya ide project sejenis?** / Butuh website, aplikasi, atau tools yang menyelesaikan masalah nyata di kampus, organisasi, atau bisnismu? Ceritakan kebutuhanmu, SCRIPTA Team siap membantu mewujudkannya.
- Tombol: `Kunjungi scripta.web.id` (buka tab baru), `Hubungi kami` (mailto subjek "Project sejenis Studia")
- Email kecil: `works.scripta@gmail.com`
- Tombol tutup: `Lanjut ke Studia`
- Kunci sesi: `studia:promo-seen`

## 8. Gaya penulisan teks Skemify (untuk nada Studia)

Kalimat pendek, langsung, tanpa jargon pemasaran, memakai "kamu". Judul berbentuk pernyataan yang memuat manfaat nyata ("Sertifikat masuk, formulir jadi."). Angka konkret dipakai sebagai bukti (3,0 SKEM, ±60 formulir, 1×). Catatan kecil menjawab kekhawatiran ("Tanpa akun dan tanpa unggah ke server."). Studia mengikuti nada ini.

## 9. Pemetaan ke komponen Studia

| Komponen Studia | Ambil dari Skemify |
|---|---|
| Header, navigasi pil, kotak progres, tombol "Data" | Header Skemify (nav: Perpustakaan, Progres) |
| Hero landing | Hero Skemify, ilustrasi diganti maskot Studia |
| Strip statistik (jumlah mata kuliah, soal, kasus) | Strip navy tiga angka |
| Kartu mata kuliah | Kartu `border-2 shadow-[4px_4px_0]` dengan nomor, ikon, label mono |
| Tombol, chip, kotak catatan, dialog | Kelas komponen yang sama |
| Penampil materi | Kolom baca di atas `paper` dengan kartu `sheet` |
| Pop-up SCRIPTA | Bagian 7 |

## 10. Yang dihindari (supaya tidak terasa AI slop)

- Gradien ungu atau biru-ke-ungu, kaca buram (glassmorphism), bayangan lembut besar.
- Sudut sangat membulat dan kartu tipis tanpa garis.
- Ikon emoji sebagai dekorasi, ilustrasi stok generik, tiga kartu fitur dengan ikon sama.
- Kalimat pemasaran umum ("revolusioner", "tingkatkan produktivitasmu").
- Mengubah palet. Pakai token di atas apa adanya.
