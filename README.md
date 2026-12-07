# Studia

Perpustakaan belajar dari SCRIPTA Team: materi ringkas, latihan bertingkat, dan simulasi ujian per mata kuliah. Situs statis, tanpa akun dan tanpa server. Progres tersimpan di browser.

## Menjalankan

```bash
npm ci
npm run dev        # http://localhost:5173
npm test           # Vitest
npm run build      # hasil di dist/
```

`dev`, `build`, dan `test` menjalankan `npm run content` lebih dulu. Skrip itu memvalidasi `content/` dengan zod dan menulis `src/content/generated/` (tidak masuk git). Build gagal dengan pesan jelas bila ada id ganda, indeks jawaban di luar jangkauan, berkas rujukan hilang, atau kode Java kosong.

## Struktur

| Lokasi | Isi |
|---|---|
| `content/<slug>/` | Sumber konten satu mata kuliah: `materi/*.md`, `bank.json` (atau `pg.json`, `isian.json`, ...), `smells.json` atau `kamus.json`, `kasus/`, `kode-ngoding/`, `kode-refactor/`, `rencana.json`, `ujian.json` |
| `scripts/` | Pemuat dan validator konten, penghitung statistik |
| `src/content/` | Skema zod, registry mata kuliah (`subjects.ts`), pemuat lazy |
| `src/progress/` | Penyimpanan progres, migrasi dari `cc_belajar_v1`, ekspor dan impor |
| `src/features/` | Latihan (pilihan ganda, isian, ngoding, refactor, diagram), kartu, kuis, ujian, playground |
| `src/pages/`, `src/subject/` | Halaman landing, progres, tentang, dan kerangka mata kuliah |
| `docs/`, `reference/` | Bahan analisis dan acuan awal proyek |

## Menambah mata kuliah

1. Buat `content/<slug>/` dengan berkas yang sama seperti `content/clean-code/`.
2. Tambahkan satu entri di `src/content/subjects.ts` (slug, judul, tagline, `status`, dan daftar `features`).
3. Jalankan `npm test`. Statistik di landing dihitung otomatis dari folder.

Inti aplikasi tidak menyebut nama mata kuliah mana pun; hanya `subjects.ts` dan `content/` yang tahu.

## Penyimpanan

- `studia:progress:v1` (localStorage): progres semua mata kuliah, dipecah per slug.
- `studia:promo-seen` (sessionStorage): pop-up SCRIPTA sudah ditutup di sesi ini.
- `cc_belajar_v1`: kunci situs lama, dibaca sekali untuk migrasi.

## Deploy

Lihat `docs/05_DEPLOY_VPS.md`. Hasil `dist/` berupa berkas statis; server perlu fallback ke `index.html` karena rute memakai path asli.
