# K3 - Toko Buku Online

Kategori latihan: **Change Preventers**

## Skenario

Sebuah toko buku online menjual buku cetak dan e-book. Saat checkout, sistem menghitung diskon, PPN, ongkos kirim, lalu membuat invoice dan mencatat log. Ada juga estimasi keranjang dan laporan PPN.

## Berkas awal (folder `orig/`)

| Berkas | Jumlah baris |
|---|---|
| `CartPreview.java` | 7 |
| `Delivery.java` | 5 |
| `DigitalDelivery.java` | 17 |
| `EBook.java` | 10 |
| `Main.java` | 24 |
| `Order.java` | 37 |
| `OrderManager.java` | 45 |
| `PhysicalBook.java` | 17 |
| `PhysicalDelivery.java` | 17 |
| `Product.java` | 19 |
| `SalesReport.java` | 11 |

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

1. Divergent Change
2. Shotgun Surgery
3. Parallel Inheritance Hierarchies

## Output yang harus tetap sama

```
Estimasi keranjang #1: Rp444000
INVOICE #1
- Clean Code | Rp250000 | Kirim paket Clean Code
- Design Patterns | Rp150000 | Kirim tautan unduh Design Patterns
Diskon: Rp20000
PPN 11%: Rp44000
Ongkir: Rp12000
TOTAL: Rp436000
INVOICE #2
- Refactoring | Rp300000 | Kirim paket Refactoring
- Java Dasar | Rp80000 | Kirim tautan unduh Java Dasar
- Design Patterns | Rp150000 | Kirim tautan unduh Design Patterns
Diskon: Rp2000
PPN 11%: Rp58300
Ongkir: Rp15000
TOTAL: Rp601300
Laporan: 2 pesanan, PPN terkumpul Rp102300
order 1 total 436000
order 2 total 601300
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
