# 12. Secure Coding, SAST, dan Secret Scanning

## 12.1 Istilah yang harus tepat

| Istilah | Arti |
|---|---|
| **Weakness** | Kelemahan desain atau implementasi (diklasifikasi dengan **CWE**, misal CWE-89 SQL injection, CWE-79 XSS) |
| **Vulnerability** | Kondisi pada sistem tertentu yang dapat dieksploitasi dan berdampak |
| **Finding** | Keluaran alat atau reviewer yang **masih harus diverifikasi** |
| **False positive** | Alarm yang ternyata bukan masalah |
| **False negative** | Masalah nyata yang tidak terdeteksi |
| **Severity** | Tingkat keparahan; **confidence** adalah keyakinan temuan benar |

Temuan SAST belum otomatis berarti vulnerability.

## 12.2 Source, propagator, sanitizer, sink

Aliran data dianalisis dari asal ke tujuan:

- **Source**: asal data tidak tepercaya (query string, body, header, cookie, berkas, queue).
- **Propagator**: operasi yang meneruskan atau mengubah data.
- **Sanitizer**: kontrol yang menurunkan risiko untuk konteks tertentu.
- **Sink**: operasi sensitif (eksekusi perintah, query database, render HTML, akses berkas).

Ini dasar **taint analysis**.

## 12.3 Validasi, encoding, injection

- **Input validation**: pastikan bentuk, tipe, panjang, rentang, dan makna sebelum diproses. Utamakan **allowlist** daripada denylist.
- **Output encoding**: encode sesuai konteks tujuan (HTML, atribut, JavaScript, URL). Validasi input **bukan pengganti** encoding.
- **Query terparameterisasi** jauh lebih kuat daripada menghapus tanda kutip dari input, karena memisahkan kode dari data.
- Untuk eksekusi perintah, gunakan **allowlist operasi**, bukan menyusun string shell dari input.

## 12.4 Autentikasi, otorisasi, error, logging

Otorisasi diperiksa **di server** dan diulang untuk setiap operasi sensitif. Hindari **IDOR**: periksa hubungan identitas, peran, dan objek. Pesan error tidak membocorkan detail internal. Log mencatat kejadian penting tanpa memuat secret. **ASVS** membantu menyusun acceptance criteria verifikasi.

## 12.5 SAST dan batasnya

**SAST** menganalisis source tanpa menjalankan aplikasi, memakai token, AST, informasi semantik, control flow, dan data flow. **Semgrep** memakai rule yang menyatakan pola atau aliran. Kelebihan: umpan balik cepat, lokasi dekat baris kode, bisa dijalankan di editor, pre-commit, pull request, dan CI.

Batas: tidak melihat konfigurasi runtime, bisa melewatkan jalur dinamis (false negative), dan menghasilkan false positive. Rule yang baik punya contoh `ruleid` (harus terdeteksi) dan `ok` (tidak boleh terdeteksi).

## 12.6 Secret scanning

Mencari pola kredensial di berkas dan **riwayat version control**, dengan prefix, regex, checksum, entropi, atau konteks kata kunci. **Gitleaks** memindai repository, direktori, berkas, dan stdin.

**Menghapus secret dari commit terbaru tidak cukup**: nilainya masih ada di riwayat Git, fork, cache, dan mungkin sudah disalin. Respons yang benar: **cabut dan rotasi** kredensial, periksa penyalahgunaan, baru bersihkan riwayat bila perlu.

## 12.7 Triage dan gate

Triage mengubah finding menjadi keputusan: periksa kebenaran pola, source, sink, jalur eksekusi, otorisasi, kontrol kompensasi, aset, dampak, likelihood, dan apakah diperkenalkan oleh perubahan ini. Severity alat hanya titik awal.

- Temuan yang memblokir merge: terkonfirmasi, terjangkau, dampak tinggi.
- Temuan yang boleh dijadwalkan: dampak rendah atau ada kontrol kompensasi.
- **Allowlist** temuan harus sempit, punya pemilik, alasan, dan masa tinjau.
- Setiap perbaikan diikuti **regression test**, dan evidence scan harus dapat direproduksi (versi tool, rule, parameter, exit code).

> Kunci mengingat: validasi input menolak yang buruk, encoding mengamankan keluaran, parameterisasi memisahkan kode dari data.
