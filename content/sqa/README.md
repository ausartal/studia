# Konten SQA

Mata kuliah Software Quality Assurance, dengan fokus empat dimensi pengujian: Automation, Code Transparency, Change-Related, dan Testers. Sumber: catatan "SQA UAS" dan slide Agile SQA bagian 5. Isinya ringkasan dengan kata sendiri.

## Isi folder

| Berkas | Isi |
|---|---|
| `materi/01..06_*.md` | Enam bab: peta model, empat dimensi, strategi ujian |
| `pg.json` | 200 pilihan ganda, bidang `level` 1 mudah, 2 menengah, 3 susah |
| `esai.json` | 50 soal esai: test case, klasifikasi, analisis, non-teknis |
| `isian.json` | 57 soal isian singkat (juga menjadi kartu kilat) |
| `kamus.json` | 43 istilah (juga menjadi kartu kilat dan kuis tebak) |
| `rencana.json` | Rencana belajar tujuh hari |

Tidak ada `ujian.json`: simulasi ujian saat ini hanya mendukung isian, coding, refactor, dan diagram. Latihan ujian untuk SQA memakai mode Ujian pada halaman pilihan ganda dan halaman esai.

## Bentuk berkas

- `pg.json`: `{ id, topik, level, q, opts[4], ans, e }`. Posisi jawaban benar sudah diseimbangkan dan panjang opsi tidak membocorkan jawaban.
- `esai.json`: `{ id, topik, jenis, level, waktu, soal, kunci, rubrik: [{ teks, poin }] }`. Kunci hanya contoh jawaban. Rubrik dipakai untuk menilai diri.
- `kamus.json`: bidang `ciri` menjadi sisi depan kartu, jadi harus menjelaskan istilah tanpa menyebut namanya. Label bagian kamus untuk SQA diatur lewat `kamusLabels` di `src/content/subjects.ts`.
