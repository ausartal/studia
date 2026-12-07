# 1. Dasar Clean Code, Code Smell, dan Prinsip Desain

## 1.1 Apa itu clean code?

Clean code adalah kode yang **mudah dibaca, dipahami, diubah, dan diuji** oleh orang lain (atau diri sendiri enam bulan lagi). Program yang "jalan dan outputnya benar" belum tentu bersih. Kode yang bersih punya ciri:

- Nama variabel, method, dan class **menjelaskan maksudnya** (`totalPrice`, bukan `x`).
- Method **pendek** dan hanya mengerjakan **satu hal**.
- Class punya **satu tanggung jawab** yang jelas.
- Tidak ada **duplikasi** dan tidak ada **kode mati**.
- Perubahan satu aturan bisnis **cukup dilakukan di satu tempat**.

## 1.2 Code smell

**Code smell** adalah indikasi kelemahan pada struktur atau desain kode yang berpotensi menyulitkan pengembangan dan pemeliharaan (*software development and maintenance*).

Poin yang wajib diingat:

- Code smell **bukan bug**. Program tetap jalan normal dan outputnya benar.
- Code smell adalah **gejala**, bukan vonis. Perlu diperiksa dulu apakah benar-benar bermasalah.
- Dampaknya: memperlambat development, menyulitkan maintenance, memperbesar risiko bug di kemudian hari, membuat perubahan satu bagian merembet ke bagian lain, dan membuat kode makin kompleks.

**Contoh:** method 100 baris yang outputnya benar. Saat developer ingin mengubah satu proses di dalamnya, ia harus memahami seluruh isi method dulu. Itu smell (Long Method), bukan bug.

### Bug vs code smell

| | Bug | Code smell |
|---|---|---|
| Arti | Kesalahan yang membuat program tidak berjalan sesuai harapan | Indikasi kelemahan desain kode |
| Dampak | Error atau hasil salah | Belum tentu error |
| Alasan diperbaiki | Supaya fungsi berjalan benar | Supaya kode mudah dikembangkan dan dipelihara |
| Contoh | Total Rp100.000 menjadi Rp120.000 karena salah hitung | Hitung total, validasi bayar, dan kirim notifikasi dalam satu method panjang |

> Prinsip kerja dari catatan kuliah: **di-develop dulu, baru di-inspect.** Kode tidak harus langsung bersih sejak awal. Smell dicari dan dibersihkan setelah fitur jalan.

## 1.3 Refactoring

**Refactoring** adalah mengubah **struktur internal** kode untuk memperbaiki desain **tanpa mengubah perilaku yang terlihat dari luar** (output dan hasil program tetap sama).

Aturan emas refactoring:

1. Pastikan ada **baseline**: jalankan program/skenario dulu dan simpan outputnya.
2. Ubah dalam **langkah kecil** (satu refactoring per langkah).
3. Setelah tiap langkah, **compile dan jalankan lagi**. Output harus identik dengan baseline.
4. Kalau output berubah, berarti itu bukan refactoring murni. Cek lagi langkah terakhir.

Alur lengkap soal refactoring di ujian: **jalankan skenario (baseline) → temukan smell (lokasi + bukti) → pilih teknik → terapkan → jalankan skenario lagi (output sama) → gambar class diagram kode hasil refactoring.**

## 1.4 Peta kategori code smell

| Kategori | Inti masalah | Smell |
|---|---|---|
| **Bloaters** | Kode/method/class terlalu besar | Long Method, Large Class, Long Parameter List, Primitive Obsession, Data Clumps |
| **Object-Orientation Abusers** | Fitur OOP dipakai salah atau tidak tuntas | Alternative Classes with Different Interfaces, Refused Bequest, Switch Statement, Temporary Field |
| **Change Preventers** | Satu perubahan memaksa perubahan di banyak tempat | Divergent Change, Shotgun Surgery, Parallel Inheritance Hierarchies |
| **Couplers** | Ketergantungan antarclass berlebihan | Feature Envy, Inappropriate Intimacy, Message Chain, Middle Man |
| **Dispensables** | Ada bagian kode yang sebenarnya tidak perlu | Comments, Duplicate Code, Data Class, Dead Code, Lazy Class, Speculative Generality |

Total ada **22 smell**. Tiap smell dibahas di bab 2 sampai 6.

## 1.5 Prinsip desain yang sering muncul

Setiap smell "melanggar" satu atau lebih prinsip. Di soal isian, biasanya ada pertanyaan *"prinsip apa yang dilanggar?"*.

| Prinsip | Arti singkat | Smell yang sering melanggar |
|---|---|---|
| **KISS** (Keep It Simple, Stupid) | Buat sesederhana mungkin | Long Method, Large Class, Long Parameter List, Primitive Obsession, Data Clumps, Temporary Field, Middle Man, Comments, Lazy Class, Speculative Generality |
| **DRY** (Don't Repeat Yourself) | Satu logika, satu tempat | Duplicate Code, Shotgun Surgery, Parallel Inheritance Hierarchies, Alternative Classes with Different Interfaces |
| **YAGNI** (You Aren't Gonna Need It) | Jangan buat yang belum dibutuhkan | Speculative Generality, Lazy Class, Middle Man |
| **SRP** (Single Responsibility Principle) | Satu class/method, satu alasan untuk berubah | Long Method, Large Class, Divergent Change, Shotgun Surgery, Feature Envy, Primitive Obsession, Data Clumps |
| **OCP** (Open-Closed Principle) | Terbuka untuk ekstensi, tertutup untuk modifikasi | Switch Statement, Parallel Inheritance Hierarchies |
| **LSP** (Liskov Substitution Principle) | Subclass harus bisa menggantikan superclass tanpa merusak perilaku | Refused Bequest |
| **ISP** (Interface Segregation Principle) | Jangan paksa class bergantung pada method yang tidak dipakai | Large Class (interface gemuk), Refused Bequest |
| **DIP** (Dependency Inversion Principle) | Bergantung pada abstraksi, bukan implementasi konkret | Switch Statement, Inappropriate Intimacy |
| **DbC** (Design by Contract) | Nilai punya aturan (prasyarat, pascasyarat, invarian) yang dijaga | Primitive Obsession |
| **Law of Demeter** | Bicara hanya dengan "teman dekat", jangan menelusuri rantai objek | Message Chain |
| **Low Coupling** | Ketergantungan antarclass sekecil mungkin | Feature Envy, Inappropriate Intimacy, Message Chain |
| **High Cohesion** | Isi satu class saling berkaitan erat | Large Class, Divergent Change, Data Class |
| **Encapsulation / Information Hiding** | Sembunyikan detail internal, sediakan akses lewat method | Inappropriate Intimacy, Data Class |

### Rincian yang sering ditanya

- **KISS**: kode sederhana mudah dipahami. Dilanggar saat ada kompleksitas yang tidak perlu.
- **DRY**: kalau aturan berubah, kamu hanya mau mengubah di satu tempat.
- **YAGNI**: jangan menulis fitur "buat jaga-jaga". Kebutuhan masa depan sering tidak pernah datang.
- **SRP**: tanya "ada berapa alasan class ini harus berubah?". Lebih dari satu berarti melanggar.
- **OCP**: menambah variasi baru (tipe pembayaran baru) cukup dengan **menambah class**, bukan mengedit `switch` yang lama.
- **LSP**: kalau `Penguin extends Bird` dan `Bird.fly()` ada, `Penguin` tidak bisa menggantikan `Bird` dengan benar.
- **Law of Demeter**: metode hanya boleh memanggil method pada (1) dirinya sendiri, (2) parameternya, (3) objek yang ia buat, (4) field-nya langsung. Jangan `a.getB().getC().getD()`.

## 1.6 Cara membaca "bau" dengan cepat

Tanya pertanyaan ini ke kode yang kamu lihat:

1. **Ukuran**: ada yang terlalu panjang atau terlalu besar? → Bloaters.
2. **OOP**: ada `switch` pada tipe, subclass yang menolak warisan, field yang kadang kosong? → OO Abusers.
3. **Perubahan**: kalau aturan X berubah, berapa tempat yang harus diedit? Berapa alasan class ini berubah? → Change Preventers.
4. **Hubungan**: method ini sebenarnya lebih "milik" class lain? Ada rantai `a.b().c().d()`? Ada class yang cuma meneruskan? → Couplers.
5. **Mubazir**: ada yang tidak dipakai, diulang, atau dibuat "kalau-kalau nanti"? → Dispensables.
