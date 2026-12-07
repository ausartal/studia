# 04. Konsep Studia

## 1. Satu kalimat

Studia adalah perpustakaan belajar dari SCRIPTA Team: tiap mata kuliah punya materi ringkas, latihan bertingkat, dan simulasi ujian dalam satu tempat, bisa dipakai tanpa akun.

Alamat: `https://studia.scripta.web.id`

## 2. Nama

"Studia" berasal dari bahasa Latin untuk "upaya belajar", dan terdengar serumpun dengan Scripta dan Skemify. Pendek, mudah dieja, tidak terkait nama merek lain yang kami tahu. Tagline bergaya Skemify (kalimat pendek, ada manfaat nyata): **"Materi masuk, latihan jalan."** Cadangan: "Belajar sampai bisa, bukan sampai hafal."

## 3. Pengguna dan tujuan

Mahasiswa yang menyiapkan ujian dan butuh satu tempat rapi: baca, latihan, uji diri, lihat kemajuan. Tujuan pertama adalah dipakai sendiri untuk ujian Clean Code, lalu dibuka untuk teman.

Tujuan yang bisa diukur:

- Dari landing ke latihan pertama dalam 2 klik.
- Halaman pertama tidak memuat pustaka berat (Mermaid hanya dimuat di halaman diagram).
- Seluruh progres tetap di perangkat pengguna, tidak ada akun dan tidak ada server.

## 4. Alur pengguna

```
studia.scripta.web.id
   │  (pertama kali dalam sesi: pop-up "Dipersembahkan oleh SCRIPTA Team")
   ▼
Landing "/"  ──  hero, strip angka, perpustakaan mata kuliah (2 kartu), cara kerja, footer
   │
   ├─ pilih Clean Code ──▶ "/clean-code"  (beranda mata kuliah)
   │        ├─ Materi (9 bab) ─ Kamus ─ Kartu ─ Kuis
   │        ├─ Kasus K1-K5
   │        ├─ Latihan: PG · Isian · Ngoding · Refactor · Diagram
   │        ├─ Alat: playground diagram
   │        └─ Ujian: simulasi 90 menit
   │
   ├─ pilih SQA ──▶ "/sqa"  (status "Segera hadir" sampai konten ada)
   │
   └─ "Progres" ──▶ "/progres" (ringkasan semua mata kuliah, ekspor/impor data)
```

## 5. Landing (halaman biasa, hanya etalase)

Sesuai permintaan: landing page biasa yang tugasnya menunjukkan apa isi perpustakaan.

Urutan bagian (mengikuti ritme Skemify):

1. **Hero**: judul "Belajar sampai bisa." (tebak: stabilo kuning di kata "bisa"), satu paragraf, tombol utama "Lihat perpustakaan" (anchor ke bagian bawah) dan tombol sekunder "Mulai Clean Code". Baris kecil: "Tanpa akun dan tanpa unggah ke server. Progres tersimpan di perangkatmu." Kanan: ilustrasi maskot Studia (kertas dengan wajah, gambar tangan) memegang pensil.
2. **Strip navy**: tiga angka kuning besar, dihitung dari konten: jumlah mata kuliah, total soal, total bab.
3. **Perpustakaan**: grid kartu mata kuliah. Setiap kartu: nomor bulat kuning di sudut, nama (display), tagline, chip fitur (Materi, Kasus, 5 jenis latihan, Ujian), angka kecil mono ("9 bab · 5 kasus · 264 soal"), dan tombol "Buka". Kartu SQA memakai status "Segera hadir" (garis putus, tombol nonaktif). Bila nanti ada 3 sampai 6 mata kuliah, grid tetap muat. Siapkan kolom pencarian dan filter hanya bila lebih dari 6.
4. **Cara kerja**: tiga kartu bernomor (1 Baca, 2 Latih, 3 Uji). Teks singkat, tanpa ikon generik.
5. **Kotak catatan putus-putus**: ajakan "Punya mata kuliah yang mau dimasukkan? Kirim materinya ke SCRIPTA." dengan tautan email.
6. **Footer**: "Dibuat oleh SCRIPTA Team · scripta.web.id · works.scripta@gmail.com".

Jumlah soal Clean Code saat ini: 177 + 73 + 8 + 6 + 8 = **272** (pilihan ganda, isian, ngoding, refactor, diagram). Jangan ketik angka ini di kode; hitung dari data.

## 6. Tampilan belajar (di dalam mata kuliah)

Layout dua kolom di layar lebar: sidebar kiri (bagian-bagian mata kuliah, progres per bagian), konten kanan. Di layar kecil sidebar menjadi tab geser mendatar di bawah header (seperti `.tabs` di situs lama). Header tetap header Studia (navy, garis bawah kuning) dengan nama mata kuliah di sebelah logo.

Fitur yang dibawa dari situs lama (lihat `01_ANALISIS_SITUS_LAMA.md` bagian 4). Semuanya bergantung pada daftar `features` mata kuliah, jadi SQA bisa memakai subset.

Tambahan kecil yang masuk akal dan murah:

- Navigasi keyboard, tautan "lanjut ke bab berikutnya", dan penanda posisi baca.
- Mode cetak untuk materi (CSS `@media print`).
- Pencarian cepat lintas materi dan kamus (client-side, tanpa server).

Tidak masuk versi pertama: akun, sinkron antarperangkat, komentar, AI di dalam situs.

## 7. Arah ke depan (jangan dibangun dulu, tapi jangan dihalangi)

Skema konten umum membuat mata kuliah baru cukup berupa folder `content/<slug>/` dan satu entri registry. Calon: SQL, computer vision, OOP, dan topik non-teknis. Beberapa jenis latihan khusus Java (ngoding, refactor) hanya aktif bila mata kuliahnya memang memakainya. Untuk topik lain, jenis baru bisa ditambah (misalnya "query SQL" dengan pembanding hasil) lewat satu modul fitur tanpa menyentuh yang lain.

## 8. Teknologi (usulan, bisa diganti)

| Hal | Pilihan | Alasan |
|---|---|---|
| Bundler | Vite | Sama seperti Skemify |
| UI | React 19 + TypeScript | Sama seperti Skemify, tipe menjaga skema konten |
| Gaya | Tailwind CSS v4 dengan token dari `reference/skemify/tokens.css` | Sama seperti Skemify |
| Rute | React Router 7 (mode data atau deklaratif) | Path asli, mudah dimuat per bagian |
| State | Store kecil dengan `useSyncExternalStore` (seperti Skemify) atau Zustand | Progres lokal |
| Markdown | `marked` + `DOMPurify` atau `react-markdown` | Materi dan penjelasan soal |
| Sorot kode | `shiki` atau `highlight.js` dengan bahasa yang dibatasi (Java, SQL) | Muat saat dibutuhkan |
| Diagram | `mermaid`, impor dinamis | 5,7 MB tidak boleh di jalur awal |
| Font | `@fontsource-variable/bricolage-grotesque`, `@fontsource-variable/hanken-grotesk`, `@fontsource/ibm-plex-mono` | Dibundel sendiri, tanpa CDN |
| Tes | Vitest + Testing Library; tes konten (skema, indeks jawaban); satu uji Playwright untuk alur landing ke latihan | Menjaga soal tidak rusak |
| Hosting | Berkas statis di Caddy | Lihat `05_DEPLOY_VPS.md` |

Alternatif bila Visual Studio dipakai dengan toolchain .NET: Blazor WebAssembly atau ASP.NET statis bisa saja, tetapi token Tailwind dan komponen Skemify paling cepat dipindah ke React. Pilih satu dan tetap pada tata letak serta token yang sama.

## 9. Risiko dan hal yang perlu diputuskan

| Hal | Status |
|---|---|
| Isi SQA | **Belum ada.** Diasumsikan Software Quality Assurance. Perlu materi dari kamu (lihat `content/sqa/README.md`). Sampai ada, kartu tampil "Segera hadir" |
| Maskot dan logo Studia | Belum ada. Sementara pakai `reference/skemify/assets/scripta*.png` sebagai penanda posisi, lalu gambar maskot kertas-berwajah dengan pensil. Buat sebagai SVG |
| Domain belajar.scripta.web.id | Tidak pernah aktif, abaikan. Salinan di VPS (`/srv/belajar`) boleh dihapus setelah Studia live |
| Ukuran konten | `bank.json` sekitar 385 KB termasuk kode. Pecah dan muat per jenis latihan |
| Hak cipta materi | Materi disusun dari slide dosen. Studia dipakai belajar pribadi dan teman; jangan menyalin slide mentah ke situs publik |
