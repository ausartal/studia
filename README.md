<div align="center">

<img src="public/studia-light.png" alt="Logo Studia" width="96" />

# Studia

**Ringkas materinya, tajam ujinya.**

Perpustakaan belajar dari [SCRIPTA Team](https://scripta.web.id): materi ringkas, latihan bertingkat, dan simulasi ujian per mata kuliah. Tanpa akun, tanpa server, progres tersimpan di perangkatmu.

[**Buka Studia → studia.scripta.web.id**](https://studia.scripta.web.id)

![React](https://img.shields.io/badge/React-19-20232a?logo=react&logoColor=61dafb)
![TypeScript](https://img.shields.io/badge/TypeScript-strict-3178c6?logo=typescript&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-8-646cff?logo=vite&logoColor=white)
![Tailwind](https://img.shields.io/badge/Tailwind-4-06b6d4?logo=tailwindcss&logoColor=white)
![Tests](https://img.shields.io/badge/tests-45%20passing-2c9a55)

</div>

![Landing Studia](docs/screenshots/landing.jpg)

## Isi perpustakaan

| Mata kuliah | Materi | Latihan |
|---|---|---|
| **Clean Code** | 9 bab, 5 kasus, kamus 22 istilah | 272 soal: pilihan ganda, isian, ngoding, refactoring, class diagram, plus simulasi ujian |
| **SQA** (Software Quality Assurance) | 6 bab, kamus 43 istilah | 307 soal: 200 pilihan ganda bertingkat, 57 isian, 50 esai dengan rubrik |
| **DevOps** (DevSecOps berbasis Docker) | 17 bab, kamus 55 istilah | 240 soal: 170 pilihan ganda bertingkat, 51 isian, 19 esai dengan rubrik |

Total 819 soal dan 32 bab. Mata kuliah baru tinggal ditambahkan sebagai folder konten (lihat di bawah).

## Fitur

- **Materi per bab** dalam Markdown, lengkap dengan contoh kode dan diagram Mermaid.
- **Kamus, kartu kilat, dan kuis tebak** yang dibuat otomatis dari daftar istilah dan soal isian.
- **Latihan bertingkat**: pilihan ganda dengan filter topik dan tingkat kesulitan, isian, esai dengan kunci tersembunyi dan penilaian diri lewat rubrik, ngoding, refactoring, dan class diagram.
- **Simulasi ujian** bertimer dengan riwayat nilai.
- **Rapor** progres per mata kuliah, dengan ekspor dan impor JSON untuk pindah perangkat.
- **Statis dan privat**: tidak ada akun, tidak ada data yang dikirim ke server.

<table>
  <tr>
    <td width="50%"><img src="docs/screenshots/pilihan-ganda.jpg" alt="Latihan pilihan ganda SQA" /></td>
    <td width="50%"><img src="docs/screenshots/esai.jpg" alt="Latihan esai SQA dengan rubrik" /></td>
  </tr>
  <tr>
    <td align="center"><sub>Pilihan ganda dengan filter topik dan tingkat</sub></td>
    <td align="center"><sub>Esai dengan kunci dan rubrik penilaian diri</sub></td>
  </tr>
</table>

![Kamus Clean Code](docs/screenshots/kamus.jpg)

## Tumpukan teknologi

Vite, React 19, TypeScript strict, Tailwind CSS 4, React Router, zod untuk validasi konten, marked dan DOMPurify untuk Markdown, Mermaid (dimuat saat dibutuhkan), serta Vitest dan Testing Library. Font Fraunces, Hanken Grotesk, dan IBM Plex Mono dipaketkan lewat `@fontsource`.

## Menjalankan

```bash
npm ci
npm run dev        # http://localhost:5173
npm test           # Vitest
npm run build      # hasil di dist/
```

`dev`, `build`, dan `test` menjalankan `npm run content` lebih dulu. Skrip itu memvalidasi `content/` dengan zod dan menulis `src/content/generated/` (tidak masuk git). Build gagal dengan pesan jelas bila ada id ganda, indeks jawaban di luar jangkauan, berkas rujukan hilang, atau kode kosong.

## Struktur

| Lokasi | Isi |
|---|---|
| `content/<slug>/` | Sumber konten satu mata kuliah: `materi/*.md`, `pg.json`, `isian.json`, `esai.json`, `kamus.json`, `kasus/`, `rencana.json`, `ujian.json`, dan seterusnya |
| `scripts/` | Pemuat dan validator konten, penghitung statistik |
| `src/content/` | Skema zod, registry mata kuliah (`subjects.ts`), pemuat lazy |
| `src/progress/` | Penyimpanan progres, migrasi dari situs lama, ekspor dan impor |
| `src/features/` | Latihan, kartu, kuis, ujian, playground diagram |
| `src/pages/`, `src/subject/` | Landing, rapor, tentang, dan kerangka mata kuliah |
| `docs/` | Dokumen konsep dan panduan deploy |

## Menambah mata kuliah

1. Buat `content/<slug>/` dengan berkas yang sama seperti `content/clean-code/`.
2. Tambahkan satu entri di `src/content/subjects.ts` (slug, judul, singkatan, tagline, `status`, dan daftar `features`).
3. Jalankan `npm test`. Statistik di landing dihitung otomatis dari folder.

Inti aplikasi tidak menyebut nama mata kuliah mana pun; hanya `subjects.ts` dan `content/` yang tahu.

## Penyimpanan di browser

- `studia:progress:v1` (localStorage): progres semua mata kuliah, dipecah per slug.
- `studia:promo-seen` (sessionStorage): pop-up SCRIPTA sudah ditutup di sesi ini.
- `cc_belajar_v1`: kunci situs lama, dibaca sekali untuk migrasi.

## Deploy

Lihat [`docs/05_DEPLOY_VPS.md`](docs/05_DEPLOY_VPS.md). Hasil `dist/` berupa berkas statis; server perlu fallback ke `index.html` karena rute memakai path asli.

## Dibuat oleh

[SCRIPTA Team](https://scripta.web.id) · works.scripta@gmail.com

Lisensi [MIT](LICENSE).
