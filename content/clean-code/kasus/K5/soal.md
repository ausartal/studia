# K5 - Stok Toko Kelontong

Kategori latihan: **Dispensables**

## Skenario

Sebuah toko kelontong menyimpan daftar barang beserta harga dan jumlah stok. Program menghitung nilai total stok, menandai barang yang hampir habis, membuat laporan, dan mengekspor daftar barang.

## Berkas awal (folder `orig/`)

| Berkas | Jumlah baris |
|---|---|
| `Exporter.java` | 9 |
| `Item.java` | 35 |
| `Main.java` | 24 |
| `ReportGenerator.java` | 24 |
| `RupiahFormatter.java` | 5 |
| `StockService.java` | 34 |
| `TextExporter.java` | 13 |

## Tugas

1. Baca seluruh kode di `orig/`. Jalankan program dan simpan outputnya.
2. Untuk setiap code smell pada daftar di bawah, jawab tiga pertanyaan:
   - **Di bagian mana** Anda menemukan code smell ini? (nama file dan nomor baris)
   - **Mengapa** bagian tersebut termasuk code smell ini? (sertakan cuplikan kode dan dampaknya)
   - **Bagaimana** Anda memperbaikinya? (teknik refactoring, langkah berurutan, bagian lain yang ikut berubah)
3. Lakukan refactoring pada kode. Output program **harus sama persis** dengan output awal.
4. Buat class diagram (Mermaid atau gambar) yang sesuai dengan kode hasil refactoring.
5. Kumpulkan folder `src` akhir (ZIP) dan gambar class diagram.

## Code smell yang dicari

1. Comments
2. Duplicate Code
3. Data Class
4. Dead Code
5. Lazy Class
6. Speculative Generality

## Output yang harus tetap sama

```
Nilai stok: Rp698000
Menipis: Minyak
Menipis: Gula
Total nilai stok: Rp878000
Menipis: Gula
Beras x20
Minyak x13
Gula x4
Kopi x12
```

## Cara menjalankan (PowerShell)

```powershell
mkdir cls
javac -d cls orig/*.java
java -cp cls Main
```

Setelah refactoring, kompilasi folder hasil akhir dengan cara yang sama lalu bandingkan:

```powershell
java -cp cls_baru Main > after.txt
fc before.txt after.txt
```

## Format jawaban untuk tiap smell

```
Nama smell

1. Di bagian mana: (file, method, baris, temuan pendukung)
2. Mengapa: (cuplikan kode, penjelasan, dampak, prinsip yang dilanggar)
3. Perbaikan: (teknik, langkah 1..n, bagian lain yang ikut berubah)
```

Waktu latihan yang disarankan: 45-60 menit per kasus. Kerjakan dulu tanpa melihat `kunci.md`.
