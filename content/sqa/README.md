# Konten SQA (belum ada)

Folder ini sengaja kosong. Studia menampilkan kartu "Segera hadir" untuk SQA sampai konten di sini lengkap.

Singkatan SQA diasumsikan **Software Quality Assurance**. Bila yang dimaksud mata kuliah lain, ubah nama mata kuliah di registry dan di dokumen konsep.

## Yang dibutuhkan agar mata kuliah bisa dibuka

Minimal (status `ready`):

- `materi/NN_Judul.md`: satu berkas per bab, mulai dengan heading `#`.
- `pg.json`: soal pilihan ganda.

Disarankan:

- `isian.json`, `kamus.json` (istilah SQA: verification vs validation, test case, test plan, defect, severity vs priority, SDLC/STLC, black/white-box, unit/integration/system/acceptance, regression, boundary value, equivalence partitioning, metrik kualitas, standar seperti ISO 25010 dan ISO 9126, CMMI, review/inspection/walkthrough).
- `kasus/` untuk studi kasus dengan kunci.
- Bila ada latihan khusus (misalnya merancang test case dari spesifikasi), tambahkan jenis fitur baru, bukan memaksakan `coding` atau `refactor`.

## Bentuk berkas

Sama seperti `content/clean-code/`. Lihat `docs/03_PETA_RUTE_DAN_KONTEN.md` bagian 2 untuk bentuk tiap berkas. Contoh `pg.json`:

```json
[
  { "id": "S001", "topik": "Dasar", "q": "Pertanyaan ...?",
    "opts": ["A", "B", "C", "D"], "ans": 2, "e": "Penjelasan singkat mengapa C benar." }
]
```

## Cara mengisi

Kirim slide, modul, atau catatan kuliah SQA. Susun ringkas dengan kata sendiri, jangan menyalin slide mentah ke situs publik. Setelah berkas lengkap, ubah `status` SQA menjadi `ready` di `src/content/subjects.ts`.
