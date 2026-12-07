# 01. Analisis situs lama ("Belajar Clean Code")

Dokumen ini mencatat apa yang sudah ada, bagaimana jalannya, dan apa yang layak dibawa ke Studia.

## 1. Posisi saat ini

| Hal | Keadaan |
|---|---|
| Lokasi lokal | `Clean Code\Belajar\site\` (HTML, CSS, JS biasa, tanpa framework) |
| Cara jalan | Buka `index.html` langsung (file://), atau lewat server statis |
| Salinan di VPS | `/home/admin/belajar-cleancode` dan `/srv/belajar` (versi lama, belum ada folder `fonts/`) |
| Domain | `belajar.scripta.web.id` aktif dan dilayani Caddy dari `/data/sites/belajar/site`. Sejak Studia live, alamat ini dialihkan 301 ke `studia.scripta.web.id/cleancode` (lihat `05_DEPLOY_VPS.md`) |
| Penyimpanan progres | `localStorage`, kunci `cc_belajar_v1` |
| Dependensi | `marked` 16 dan `mermaid` 12 disalin lokal ke `site/vendor/` |

## 2. Isi konten (angka terkini)

| Jenis | Jumlah | Sumber |
|---|---|---|
| Bab materi | 9 bab, sekitar 9.700 kata | `materi/*.md` |
| Kasus | 5 (K1-K5), masing-masing `soal.md`, `kunci.md`, `orig/`, `sol/`, `before.txt`, `after.txt`, `diagram.mmd` | `kasus/K*` |
| Kamus smell | 22 smell, 5 kategori | `smells.json` |
| Soal pilihan ganda | 177 (9 topik) | `bank.json` > `pg` |
| Soal isian | 73 | `bank.json` > `isian` |
| Soal ngoding | 8 (C1-C8), tiap soal punya `Main.java`, solusi, output | `bank.json` > `coding`, `kode-ngoding/` |
| Soal refactoring | 6 (R1-R6), kode awal, solusi, kunci | `bank.json` > `refactor`, `kode-refactor/` |
| Soal class diagram | 8 (D1-D8), jawaban berupa Mermaid | `bank.json` > `diagram` |
| Kartu kilat | 95 (22 dari smell + 73 dari isian), dibuat saat jalan, bukan disimpan | turunan |
| Kuis "Tebak Smell" | dibuat saat jalan dari 22 smell (setiap smell punya `snippet`) | turunan |

Semua kode Java di `kasus/`, `kode-ngoding/`, dan `kode-refactor/` sudah dikompilasi dan outputnya dibandingkan. Kasus: output sebelum dan sesudah refactoring identik.

## 3. Rute situs lama

Semua rute berupa hash (`#/...`). Tidak ada pola URL "asli".

| Rute lama | Tampilan |
|---|---|
| `#/` | Beranda: ring progres, rencana 7 hari |
| `#/materi` | Daftar 9 bab |
| `#/materi/N` | Bab ke-N (N = 1..9) |
| `#/smell` | Kamus 22 smell |
| `#/kartu` | Kartu kilat (filter topik, hafal/belum) |
| `#/tebak` | Kuis tebak smell (10 soal) |
| `#/kasus` dan `#/kasus/K1..K5` | Kasus dengan 4 tab: Soal, Kode awal, Kunci, Hasil+diagram |
| `#/latihan/pg` | Pilihan ganda (umpan balik langsung) |
| `#/latihan/isian` | Isian (lihat jawaban, tandai benar atau salah) |
| `#/latihan/coding` | Soal ngoding (lihat solusi) |
| `#/latihan/refactor` | Refactoring (kode awal, kunci, hasil) |
| `#/latihan/diagram` | Class diagram (jawaban dirender) |
| `#/diagram` | Playground Mermaid |
| `#/ujian` | Simulasi ujian 90 menit (10 isian, 1 coding, 1 refactor, 1 diagram, nilai dinilai sendiri) |

## 4. Fitur yang sudah terbukti berguna (wajib dipertahankan)

1. Format belajar per mata kuliah: materi, kamus, kartu kilat, kuis, kasus, latihan empat jenis, simulasi ujian.
2. Kunci jawaban tersembunyi sampai pembaca mencoba dulu ("tampilkan kunci").
3. Penanda progres per bab, per soal (benar atau salah), per kasus, dan per tugas.
4. Render diagram Mermaid langsung, plus playground dengan templat.
5. Kartu kilat berbalik, tombol hafal/belum, pintasan keyboard (spasi, panah).
6. Simulasi ujian dengan timer, penilaian mandiri, dan riwayat nilai.
7. Menyalin kode, menampilkan beberapa berkas Java per soal (penampil berkas).

## 5. Masalah teknis situs lama

| Masalah | Dampak | Perbaikan di Studia |
|---|---|---|
| Satu berkas `app.js` (sekitar 770 baris), HTML dirakit dari string template | Sulit diubah dan diuji, rawan salah escape | React + TypeScript, komponen kecil |
| Rute hash | URL jelek, tidak bisa dibagikan rapi | Rute path asli (`/clean-code/materi/bloaters`) dengan fallback di Caddy |
| `mermaid.min.js` 5,7 MB dimuat di awal | Halaman pertama berat | Impor dinamis, hanya dimuat di halaman yang butuh diagram |
| `data.js` satu berkas besar (sekitar 385 KB) berisi semua konten | Semua konten dimuat sekalipun hanya baca satu bab | Konten dipecah per jenis dan dimuat saat dibutuhkan |
| Konten tersebar di banyak `.py` (`isian.py`, `pg.py`, `pg2.py`, `pg3.py`) lalu digabung ke `bank.json` | Sulit diedit | Konten disimpan sebagai JSON/Markdown per mata kuliah, divalidasi skema |
| Hanya satu mata kuliah, nama dan teks tertanam di kode | Tidak bisa menampung SQA dan mata kuliah lain | Registry mata kuliah dan skema konten umum |
| Tidak ada tes dan validasi konten | Soal rusak (kunci salah, opsi kosong) baru ketahuan saat dipakai | Skrip validasi konten dan tes otomatis |
| Aksesibilitas seadanya | Navigasi keyboard dan pembaca layar terbatas | Elemen semantik, fokus terlihat, `prefers-reduced-motion` |
| Progres di `localStorage` tanpa ekspor | Hilang saat ganti perangkat | Tombol "Data": ekspor dan impor JSON (seperti Skemify) |

## 6. Gaya visual situs lama

Navy dan krem dengan font Schibsted Grotesk dan JetBrains Mono. Bagus, tetapi berbeda dari identitas SCRIPTA. Studia mengikuti gaya Skemify (lihat `02_ANALISIS_STYLE_SKEMIFY.md`), jadi gaya lama tidak dibawa. Folder `reference/old-site/` hanya untuk rujukan logika.

## 7. Yang dipindah ke Studia

| Aset | Dipindah sebagai |
|---|---|
| 9 bab Markdown | `content/clean-code/materi/*.md` tanpa perubahan isi |
| `kasus/K1-K5` | `content/clean-code/kasus/K1..K5/` tanpa perubahan |
| `bank.json` | Dipecah: `pg.json`, `isian.json`, `coding.json`, `refactor.json`, `diagram.json` |
| `smells.json` | `kamus.json` (bentuk umum: istilah, kategori, ciri, teknik, prinsip, pembeda, contoh kode) |
| Kode Java ngoding dan refactor | Tetap sebagai berkas `.java`, dirujuk dari JSON |
| Logika kartu, kuis, ujian | Ditulis ulang sebagai fitur umum yang tidak tahu "Clean Code" secara khusus |
