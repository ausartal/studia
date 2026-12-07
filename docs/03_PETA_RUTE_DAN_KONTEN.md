# 03. Peta rute lama ke baru, dan bentuk data konten

## 1. Peta rute

Situs lama memakai hash (`#/...`) dan tidak pernah live di domain publik, jadi tidak ada tautan eksternal yang putus. Peta ini dipakai untuk (a) memindahkan fitur satu per satu dan (b) satu handler kecil yang mengalihkan hash lama kalau seseorang membuka berkas lama.

| Rute lama | Rute baru | Catatan |
|---|---|---|
| (tidak ada) | `/` | Landing + perpustakaan mata kuliah (baru) |
| `#/` | `/clean-code` | Beranda mata kuliah: ring progres, rencana 7 hari |
| `#/materi` | `/clean-code/materi` | Daftar bab |
| `#/materi/N` | `/clean-code/materi/:slug` | Slug dari nama berkas (lihat tabel 2) |
| `#/smell` | `/clean-code/kamus` | Kamus istilah (22 smell) |
| `#/kartu` | `/clean-code/kartu` | Kartu kilat |
| `#/tebak` | `/clean-code/kuis` | Kuis tebak smell |
| `#/kasus` | `/clean-code/kasus` | Daftar kasus |
| `#/kasus/K1..K5` | `/clean-code/kasus/k1..k5` | Tab Soal, Kode awal, Kunci, Hasil+diagram (tab di state atau `?tab=`) |
| `#/latihan/pg` | `/clean-code/latihan/pg` | |
| `#/latihan/isian` | `/clean-code/latihan/isian` | |
| `#/latihan/coding` | `/clean-code/latihan/coding` | |
| `#/latihan/refactor` | `/clean-code/latihan/refactor` | |
| `#/latihan/diagram` | `/clean-code/latihan/diagram` | |
| `#/diagram` | `/clean-code/alat/diagram` | Playground Mermaid |
| `#/ujian` | `/clean-code/ujian` | Simulasi ujian |
| (tidak ada) | `/progres` | Ringkasan progres lintas mata kuliah (baru) |
| (tidak ada) | `/sqa` | Mata kuliah SQA (placeholder sampai konten ada) |
| (tidak ada) | `/tentang` | Opsional: tentang Studia dan SCRIPTA |

Rute yang tidak dikenal menampilkan halaman 404 bergaya Studia dengan tautan ke `/`.

Handler hash lama (opsional, di `main.tsx`): jika `location.hash` cocok dengan kolom kiri, panggil `navigate()` ke kolom kanan lalu hapus hash.

### Tabel 2. Slug materi

| N | Berkas | Slug |
|---|---|---|
| 1 | `01_Dasar_dan_Prinsip.md` | `dasar-dan-prinsip` |
| 2 | `02_Bloaters.md` | `bloaters` |
| 3 | `03_OO_Abusers.md` | `oo-abusers` |
| 4 | `04_Change_Preventers.md` | `change-preventers` |
| 5 | `05_Couplers.md` | `couplers` |
| 6 | `06_Dispensables.md` | `dispensables` |
| 7 | `07_Katalog_Refactoring.md` | `katalog-refactoring` |
| 8 | `08_OOP_dan_Class_Diagram.md` | `oop-dan-class-diagram` |
| 9 | `09_Strategi_Ujian.md` | `strategi-ujian` |

Judul bab diambil dari heading `#` pertama di tiap berkas. Urutan dari prefiks angka.

## 2. Bentuk data konten yang sudah ada

Bentuk nyata di `content/clean-code/` (diperiksa dari berkasnya). Nama bidang bahasa Indonesia dipertahankan di sumber; kode TypeScript boleh memetakan ke nama bahasa Inggris saat dimuat.

### `bank.json` bagian `pg` (177 item)

```json
{ "id": "Q001", "topik": "Dasar", "q": "...", "opts": ["...", "...", "...", "..."], "ans": "0", "e": "penjelasan" }
```
`ans` bertipe string berisi indeks opsi (0 sampai 3). Ubah menjadi angka saat memuat. Pertanyaan boleh memuat blok kode dalam Markdown.

### `isian` (73 item)

```json
{ "id": "I01", "topik": "Dasar", "level": "1", "q": "Kepanjangan KISS ... adalah ", "a": "jawaban singkat", "e": "penjelasan" }
```

### `coding` (8 item)

```json
{ "id": "C1", "judul": "...", "topik": "...", "waktu": "20", "soal": "teks soal",
  "hint": "...", "smells": "kriteria hasil",
  "main": "kode Main.java penguji", "expected": "output yang diharapkan",
  "solusi": [ { "file": "Cart.java", "code": "..." } ] }
```
Nilai `waktu` dalam menit (string).

### `refactor` (6 item)

```json
{ "id": "R1", "judul": "...", "waktu": "40", "smells": ["Long Method", "..."],
  "petunjuk": "...", "kunci": "Markdown peta smell dan langkah",
  "orig": [ { "file": "GradeReport.java", "code": "..." } ],
  "before": "output sebelum", "sol": [ { "file": "Grade.java", "code": "..." } ] }
```
Output setelah refactoring identik dengan `before`. Itu bukti perilaku tidak berubah, jadi tampilkan sebagai "Output sama" di UI.

### `diagram` (8 item)

```json
{ "id": "D1", "judul": "...", "jenis": "dari kode", "soal": "...", "mmd": "classDiagram ...", "catatan": "..." }
```

### `smells.json` (22 item)

```json
{ "nama": "Long Method", "kategori": "Bloaters", "ciri": "...", "teknik": ["Extract Method", "..."],
  "prinsip": "SRP, KISS", "pembeda": "...", "snippet": "potongan kode berbau" }
```
Lima kategori: Bloaters, OO Abusers, Change Preventers, Couplers, Dispensables.

### `kasus/K1..K5/`

Berkas: `soal.md`, `kunci.md`, `before.txt`, `after.txt`, `diagram.mmd`, folder `orig/` (kode awal) dan `sol/` (kode hasil refactoring). Semuanya berkas Java yang bisa dikompilasi.

## 3. Bentuk umum (target di Studia)

Studia harus tidak tahu apa pun tentang Clean Code di kode inti. Semua yang spesifik mata kuliah berada di konten dan registry.

```ts
// registry mata kuliah (src/content/subjects.ts)
export interface Subject {
  slug: string;            // "clean-code", "sqa"
  title: string;           // "Clean Code"
  tagline: string;         // satu kalimat
  status: "ready" | "soon";
  accent?: "sun" | "sky" | "leaf" | "brick";   // pilih dari token, bukan warna baru
  features: Feature[];     // fitur yang aktif untuk mata kuliah ini
  stats: { materi: number; soal: number; kasus: number };  // dihitung saat build
}

export type Feature =
  | "materi" | "kamus" | "kartu" | "kuis" | "kasus"
  | "pg" | "isian" | "coding" | "refactor" | "diagram"
  | "alat-diagram" | "ujian";
```

Sumber kebenaran per mata kuliah: folder `content/<slug>/` dengan berkas yang sama seperti `content/clean-code/`. Skrip build:

1. Membaca dan memvalidasi tiap berkas dengan skema (zod atau JSON Schema). Build gagal bila ada soal pilihan ganda tanpa kunci valid, indeks `ans` di luar jangkauan, `id` ganda, atau berkas rujukan hilang.
2. Menghitung `stats` dan menulis `src/content/generated/<slug>.json` (atau modul per jenis supaya bisa dimuat terpisah).
3. Mengonversi Markdown materi menjadi data yang dirender saat runtime dengan `marked` (atau pra-render ke HTML saat build).

Kartu kilat dan kuis tebak smell **tidak disimpan**: diturunkan saat jalan dari `isian` + `kamus`, sama seperti situs lama. Aktifkan hanya bila fiturnya ada di `features`.

## 4. Kunci penyimpanan

| Kunci | Isi |
|---|---|
| `studia:progress:v1` | Progres semua mata kuliah, dipecah per `slug` |
| `studia:promo-seen` | Di `sessionStorage`. Tanda pop-up SCRIPTA sudah ditutup di sesi ini |
| `cc_belajar_v1` | Kunci lama (hanya dibaca sekali untuk migrasi) |

Bentuk progres (usulan):

```json
{ "version": 1,
  "subjects": { "clean-code": {
      "materi": { "bloaters": "done" },
      "pg":     { "Q001": true, "Q002": false },
      "isian":  { "I01": true },
      "coding": { "C1": true }, "refactor": {}, "diagram": {},
      "kartu":  { "known": ["..."] },
      "ujian":  [ { "at": "2026-12-01T10:00:00Z", "score": 78 } ]
  } } }
```

Migrasi: bila `studia:progress:v1` belum ada dan `cc_belajar_v1` ada, baca yang lama dan petakan ke `subjects["clean-code"]`. Lihat `reference/old-site/app.js` untuk bentuk lama. Sediakan tombol "Data" dengan ekspor dan impor berkas JSON, serta "Hapus semua progres" (dengan konfirmasi).
