# 9. Strategi Ujian

Berdasarkan bentuk tugas sebelumnya, ujian kemungkinan berisi **empat jenis soal**: isian, coding, refactoring, dan class diagram.

## 9.1 Format jawaban isian "tiga bagian"

Untuk tiap smell, tugas meminta tiga hal. Pakai pola ini supaya lengkap dan terstruktur.

| Bagian | Isi | Panjang ideal |
|---|---|---|
| **1. Lokasi** | Nama file, method, nomor baris, lalu daftar temuan | 1 sampai 4 butir |
| **2. Bukti / alasan** | Potongan kode yang menunjukkan smell + penjelasan **mengapa** itu termasuk smell tsb + **dampaknya** | 1 potongan kode + 3 sampai 5 kalimat |
| **3. Refactoring** | Nama teknik + **langkah bernomor** + class/method baru + hasil (output sama) | 4 sampai 6 langkah |

### Template (isi bagian yang kosong)

```
1. Lokasi:
   <File>.java, method <nama>(...), baris <a>-<b>. [temuan tambahan bila ada]

2. Alasan:
   Potongan kode:
   <cuplik 3-8 baris>
   Ini termasuk <SMELL> karena <definisi dikaitkan dengan bukti>.
   Dampaknya: <apa yang sulit/berisiko bila aturan berubah>.
   Prinsip dilanggar: <SRP/DRY/...>.

3. Perbaikan:
   Teknik: <nama teknik resmi>.
   Langkah:
   1. <buat class/method baru ...>
   2. <pindahkan ...>
   3. <ubah pemanggil ...>
   4. <hapus kode lama ...>
   5. Compile dan jalankan skenario; output sama dengan sebelumnya.
```

## 9.2 Pembeda smell yang sering tertukar

| Pasangan | Pembeda cepat |
|---|---|
| **Long Method vs Large Class** | Satu **method** panjang vs satu **class** memikul banyak tanggung jawab |
| **Large Class vs Divergent Change** | Dilihat dari **isi sekarang** vs dilihat dari **alasan berubah** (sejarah perubahan) |
| **Divergent Change vs Shotgun Surgery** | 1 class, banyak alasan berubah vs 1 perubahan, banyak class diedit (kebalikan) |
| **Long Parameter List vs Data Clumps** | Masalah di **jumlah parameter** vs masalah di **data yang selalu bersama** |
| **Data Clumps vs Primitive Obsession** | Beberapa nilai yang berkelompok vs satu konsep yang dipalsukan dengan primitif |
| **Primitive Obsession vs Switch Statement** | Kode tipe `String/int` itu sendiri vs `switch`/`if` yang memakai kode tipe itu |
| **Switch Statement vs Parallel Hierarchies** | Conditional pilih perilaku vs dua hierarki inheritance yang tumbuh bersama |
| **Alternative Classes vs Duplicate Code** | Fungsi sama, **nama/interface beda** vs **isi kode** identik/hampir sama |
| **Refused Bequest vs Alternative Classes** | Subclass **menolak** warisan vs class tidak berhubungan tapi fungsinya sama |
| **Temporary Field vs Data Clumps** | Field **kadang kosong** (hanya sebagian proses) vs data **selalu bersama** |
| **Feature Envy vs Inappropriate Intimacy** | **Method** ingin pindah vs **class** terlalu tahu isi dalam class lain |
| **Message Chain vs Middle Man** | Menelusuri rantai objek vs class hanya meneruskan (obat yang berlebihan melahirkan yang lain) |
| **Middle Man vs Lazy Class** | Hanya delegasi vs class kecil yang nyaris tak berguna |
| **Lazy Class vs Speculative Generality** | Terlalu kecil vs terlalu umum untuk masa depan |
| **Data Class vs Primitive Obsession** | Class hanya menyimpan data vs data tidak dibungkus class sama sekali |
| **Comments vs Dead Code** | Komentar yang menutupi kode buruk vs kode tidak terpakai (kode yang di-comment-out juga dead code) |

## 9.3 Soal coding

Kemungkinan bentuk: (a) tulis class/hierarki dari deskripsi, (b) lengkapi method yang hilang, (c) buat kode **bersih sejak awal** dari kebutuhan, (d) ubah kode berbau menjadi bersih.

Checklist saat menulis kode baru:

- Nama jelas (kata benda untuk class, kata kerja untuk method, `is/has` untuk boolean).
- Method pendek, satu tugas. Tidak ada angka ajaib (pakai `static final`).
- Field `private`; perilaku di class pemilik datanya (hindari Data Class).
- Tipe domain pakai `enum`/`record`/class, bukan `String`/`int` mentah.
- Variasi perilaku lewat `interface` + polymorphism, bukan `switch` tipe.
- Parameter ≤ 4; kelompokkan jadi object bila lebih.
- Satu aturan bisnis di satu tempat (DRY).
- Jangan menambah method/parameter "buat nanti" (YAGNI).
- Tidak ada komentar yang sekadar mengulang kode.
- `main` memakai skenario yang bisa diverifikasi (cetak output).

## 9.4 Soal refactoring: alur kerja yang aman

1. **Baca** semua file dan `Main`. Jalankan program, **simpan output** (baseline).
2. **Tandai** smell. Catat file, method, baris. Cocokkan dengan definisi (lihat bab 2 sampai 6).
3. **Urutkan** perbaikan dari yang paling aman: Dead Code → Comments/Rename → Duplicate (Extract Method) → pindah method (Move Method) → pecah class (Extract Class) → polymorphism.
4. **Satu teknik per langkah**, compile tiap langkah.
5. **Jalankan lagi**, bandingkan dengan baseline.
6. **Gambar class diagram** dari kode **akhir**.
7. **Tulis jawaban** tiga bagian untuk tiap smell.

**Perintah (Windows)**

```powershell
javac -d cls *.java
java -cp cls Main > after.txt
fc before.txt after.txt     # tidak boleh ada perbedaan
```

**Jebakan umum**
- Refactoring tapi output berubah (lupa urutan cetak, pembulatan, spasi).
- Menghapus kode yang ternyata dipakai (cek pemanggil dulu).
- Membuat class baru tapi lupa menghapus yang lama (diagram tidak sesuai).
- Satu smell dijawab dengan teknik tidak relevan. Selalu sebut **nama teknik resmi** dari materi.
- Jawaban tidak menyebut **bukti kode**.

## 9.5 Cara belajar yang disarankan (7 hari)

| Hari | Fokus | Cara |
|---|---|---|
| 1 | Dasar, prinsip, katalog teknik | Baca bab 1 dan 7, kerjakan Flashcard |
| 2 | Bloaters dan OO Abusers | Baca bab 2-3, kerjakan Kuis tiap kategori, lalu Kasus 1 dan 2 |
| 3 | Change Preventers dan Couplers | Bab 4-5, Kasus 3 dan 4 |
| 4 | Dispensables | Bab 6, Kasus 5 |
| 5 | Class diagram | Bab 8, latihan diagram di playground |
| 6 | Campuran | Kuis acak semua kategori, soal coding |
| 7 | Simulasi ujian | Mode simulasi dengan timer, evaluasi kelemahan |

**Prioritas:** hafal **definisi satu kalimat + teknik utama + prinsip** untuk 22 smell. Itu yang paling sering keluar di soal isian dan menjadi dasar semua soal lain.
