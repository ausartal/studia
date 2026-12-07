# 6. Strategi Ujian: Mengklasifikasi, Merancang Test Case, dan Menjawab Esai

Bab ini merangkum cara memakai keempat dimensi saat ujian, termasuk soal esai berbentuk test case dan soal non-teknis.

## 6.1 Rumus empat pertanyaan

Untuk soal skenario apa pun, jawab empat pertanyaan ini secara berurutan. Tiap jawaban memberi **satu label**.

| # | Pertanyaan | Kata kunci di soal | Label |
|---|---|---|---|
| 1 | **Siapa** yang menjalankan langkah: manusia atau tools? | "skrip", "Selenium", "otomatis", "mengetik sendiri" | Manual / **Automated** |
| 2 | **Seberapa banyak** tester tahu kode? | "membaca kode", "tahu database", "hanya lewat layar" | **White** / **Grey** / **Black** |
| 3 | **Setelah perubahan apa**, dan memastikan apa? | "bug diperbaiki", "fitur baru", "bagian lain tetap normal" | **Confirmation** / **Regression** |
| 4 | **Siapa** pelaku pengujiannya? | "tim internal", "staf gudang", "perwakilan user" | **Alpha** / **Beta** |

Tulis jawaban sebagai gabungan, misalnya *"Automated, black box, regression, alpha"*, lalu beri **alasan satu kalimat** untuk tiap label.

> Bila soal tidak memberi informasi untuk salah satu dimensi, tulis bahwa informasinya **tidak disebutkan**, jangan menebak.

## 6.2 Tabel jebakan klasik

| Jebakan | Penjelasan |
|---|---|
| "Skrip Selenium = white box" | Skrip hanya mengisi form dan membaca layar. Itu **black box** (dan automated). |
| "Tahu ada database = white box" | Tahu sebagian arsitektur = **grey box**. White box butuh akses ke seluruh struktur/kode. |
| "Menguji login yang baru diperbaiki = regression" | Menguji bagian yang **diperbaiki** itu **confirmation**. Regression menguji **bagian lain**. |
| "Beta harus di akhir proyek" | Dalam Agile, beta **bisa di tiap iterasi**. |
| "Staf internal perusahaan = beta" | Beta adalah tim yang **mewakili user**. Tim internal pembuat = alpha. |
| "Automation = lebih baik dari manual" | Tergantung konteks. Untuk exploratory dan fitur yang sering berubah, manual sering lebih tepat. |
| "Regression pasti otomatis" | Regression **cocok** diotomatisasi, tetapi bisa manual. |
| "Hasil automated pasti benar" | Hasil tetap diperiksa tester. Script usang bisa gagal tanpa ada defect. |

## 6.3 Merancang test case

### Format tabel test case

| ID | Kondisi awal | Langkah/Input | Expected result | Actual result | Status |
|---|---|---|---|---|---|
| TC-01 | Halaman login terbuka | Username `admin`, password `123`, klik Login | Masuk ke dashboard | (diisi saat uji) | Pass/Fail |

Pada soal esai, kolom **Actual** dan **Status** biasanya tidak diisi karena belum dijalankan. Pastikan **tiap baris punya expected result yang spesifik**.

### Black box: dari requirement

Ambil requirement, pecah menjadi input yang **valid**, **tidak valid**, dan **kosong/batas**, lalu tuliskan expected output.

Contoh requirement: *"Username wajib diisi. Password minimal 6 karakter. Kombinasi benar masuk ke dashboard."*

| ID | Input | Expected |
|---|---|---|
| TC-01 | Username dan password benar | Masuk dashboard |
| TC-02 | Username benar, password salah | Login ditolak, pesan kesalahan |
| TC-03 | Username kosong | Pesan validasi "wajib diisi" |
| TC-04 | Password 5 karakter | Pesan "minimal 6 karakter" |
| TC-05 | Password tepat 6 karakter dan benar | Masuk dashboard |

### White box: dari kode

Hitung jalur dan syarat pada kode, lalu pilih input yang membuat **setiap cabang** berjalan minimal sekali.

```java
String grade(int score) {
    if (score < 0 || score > 100) return "INVALID";
    if (score >= 80) return "A";
    if (score >= 60) return "B";
    return "C";
}
```

| Input | Jalur yang dijalankan | Expected |
|---|---|---|
| `-1` | Cabang pertama (di bawah 0) | INVALID |
| `101` | Cabang pertama (di atas 100) | INVALID |
| `85` | Cabang `>= 80` | A |
| `70` | Cabang `>= 60` | B |
| `40` | Jatuh ke `return "C"` | C |

### Grey box: dari arsitektur + requirement

Tambahkan pemeriksaan yang memanfaatkan pengetahuan internal, misalnya **memeriksa data di database** setelah sebuah aksi di layar, atau memastikan sebuah pesan masuk ke antrean.

## 6.4 Memilih test untuk perubahan

Saat soal memberi daftar fitur dan sebuah perubahan:

1. Tentukan bagian yang **diubah**: itu target **confirmation**.
2. Tentukan bagian yang **berbagi kode, data, atau alur** dengan bagian yang diubah: itu target utama **regression**.
3. Sebutkan bagian yang **kemungkinan kecil terdampak** dan alasan menyederhanakannya.
4. Bila perlu, usulkan **automated** untuk regression yang berulang.

## 6.5 Pola menjawab esai skenario

Gunakan kerangka **K-A-D-K** (Klasifikasi, Alasan, Dampak, Kesimpulan):

1. **Klasifikasi:** sebut label dimensi yang relevan.
2. **Alasan:** kaitkan tiap label dengan **fakta di soal** (bukan definisi saja).
3. **Dampak/pertimbangan:** untung rugi, risiko, atau alternatif.
4. **Kesimpulan:** rekomendasi satu kalimat.

Contoh pembuka yang baik: *"Pengujian ini manual karena tester sendiri mengetik input, dan black box karena ia hanya mengamati output tanpa akses kode."*

## 6.6 Soal non-teknis

SQA tidak hanya soal teknik. Soal non-teknis menanyakan komunikasi, sikap, dan proses.

| Topik | Poin yang biasanya dinilai |
|---|---|
| **Laporan defect** | Judul jelas, langkah mereproduksi, expected vs actual, lingkungan, bukti (tangkapan layar/log), dampak |
| **Berbeda pendapat dengan developer** | Fokus pada bukti dan requirement, bukan pada orang; sampaikan fakta yang bisa direproduksi; libatkan pemilik produk bila ambigu |
| **Menyampaikan hasil ke manajer/klien** | Bahasa non-teknis, tekankan risiko dan dampak bisnis, beri rekomendasi |
| **Tekanan jadwal** | Prioritaskan berdasarkan risiko, jelaskan konsekuensi, jangan menyembunyikan temuan |
| **Kerja sama di Agile** | Tester terlibat sejak awal iterasi, bukan hanya di akhir; komunikasi langsung (*individuals and interactions over processes and tools*) |
| **Etika tester** | Jujur melaporkan, tidak menyembunyikan defect, menjaga kerahasiaan data pengguna, tidak menyalahgunakan akses |
| **Melibatkan perwakilan user** | Pilih perwakilan yang benar-benar mewakili, siapkan cara mengumpulkan feedback, tindak lanjuti masukan |

## 6.7 Manajemen waktu di ujian

- Soal klasifikasi pendek: 1 sampai 2 menit, tulis empat label dan alasan singkat.
- Soal test case: sebutkan dulu asumsi, lalu tabel. Tabel lebih cepat dinilai daripada paragraf.
- Soal non-teknis: pakai butir bernomor, 4 sampai 6 poin yang konkret.
- Sisakan beberapa menit untuk membaca ulang: pastikan **label tidak bertentangan dengan fakta soal**.

## 6.8 Ringkasan bab

- Pakai rumus empat pertanyaan untuk mengklasifikasi: **Automation, Code Transparency, Change-Related, Testers**.
- Hindari jebakan klasik pada tabel 6.2.
- Test case yang baik: spesifik, punya expected result, mencakup valid, tidak valid, dan batas.
- Untuk perubahan: confirmation pada bagian yang diubah, regression pada bagian yang terhubung.
- Jawaban esai: **Klasifikasi, Alasan, Dampak, Kesimpulan**.
