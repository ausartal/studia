# K2 - Kasir Kafe

Kategori latihan: **Object-Orientation Abusers**

## Skenario

Sebuah kafe punya program kasir. Pesanan berisi minuman dan camilan, dibayar tunai, kartu, atau dompet digital, lalu struk dikirim ke layar atau email. Minuman yang dipesan dicatat untuk dibuatkan oleh barista.

## Berkas awal (folder `orig/`)

| Berkas | Jumlah baris |
|---|---|
| `CashierService.java` | 34 |
| `ConsoleReceipt.java` | 12 |
| `Drink.java` | 27 |
| `EmailReceipt.java` | 13 |
| `Main.java` | 30 |
| `Order.java` | 64 |
| `PaymentProcessor.java` | 39 |
| `Snack.java` | 10 |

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

1. Switch Statement
2. Temporary Field
3. Refused Bequest
4. Alternative Classes with Different Interfaces

## Output yang harus tetap sama

```
E-wallet OVO-081 Rp34200
Seduh Kopi Susu 350ml
Email ke rina@mail.com | STRUK #1 | Kopi Susu, Roti Bakar | subtotal Rp38000
Kartu *4421 Rp38760
Seduh Teh Tarik 300ml
STRUK #2 | Teh Tarik, Croissant | subtotal Rp38000
Tunai Rp40000
Seduh Kopi Susu 350ml
Seduh Teh Tarik 300ml
Kembalian Rp10000
STRUK #3 | Kopi Susu, Teh Tarik | subtotal Rp40000
GAGAL #4: uang kurang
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
