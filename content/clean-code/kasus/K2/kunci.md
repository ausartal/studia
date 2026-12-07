# K2 - Kunci: Kasir Kafe (Object-Orientation Abusers)

> Kerjakan `soal.md` dulu. Buka berkas ini hanya untuk mencocokkan jawaban.

## Peta cepat

| # | Smell | Lokasi utama (orig) | Teknik perbaikan |
|---|---|---|---|
| 1 | Switch Statement | `PaymentProcessor.java` 6-18 dan 24-32, `CashierService.java` 27-31 | Replace Conditional with Polymorphism |
| 2 | Temporary Field | `PaymentProcessor.java` 2, 11, 37 (`lastChange`) | Replace Temp Field with Local Variable (nilai dikembalikan lewat objek hasil) |
| 3 | Refused Bequest | `Snack.java` 1 dan 7-8 | Replace Inheritance (Extract Superclass) |
| 4 | Alternative Classes with Different Interfaces | `ConsoleReceipt.printReceipt` vs `EmailReceipt.mailReceipt` | Extract Interface, Rename Method |

---

## 1. Switch Statement

**Di mana**
- `PaymentProcessor.pay`, baris 6-18: `switch` pada `order.paymentMethod()`.
- `PaymentProcessor.amountDue`, baris 24-32: `switch` yang sama untuk menghitung biaya.
- `CashierService.checkout`, baris 27-31: `if ("EMAIL".equals(order.receiptChannel()))` memilih saluran struk.

**Mengapa**
Cabang `"CASH"`, `"CARD"`, `"EWALLET"` muncul di dua method dengan struktur yang sama, jadi menambah metode bayar baru (misalnya QRIS) berarti menyunting dua `switch` sekaligus dan kalau lupa satu, program melempar `Metode bayar tidak dikenal`. Nilai tipe berupa `String` pula, sehingga salah ketik tidak ketahuan compiler. Ini melanggar OCP.

```java
switch (order.paymentMethod()) {
    case "CASH":   ...
    case "CARD":   return "Kartu *" + ...;
    case "EWALLET": return "E-wallet " + ...;
}
```

**Bagaimana (Replace Conditional with Polymorphism)**
1. Buat interface `PaymentMethod` dengan `amountDue(int total)` dan `pay(int due)`.
2. Buat tiga kelas: `CashPayment` (menyimpan uang diberikan), `CardPayment` (tambah 2 persen, simpan 4 digit akhir), `EWalletPayment` (potong 10 persen maksimal 5000, simpan referensi).
3. Ubah `Order` agar menyimpan objek `PaymentMethod`, bukan `String`.
4. Hapus kedua `switch`. `Order.pay()` cukup memanggil `paymentMethod.pay(paymentMethod.amountDue(total()))`.
5. `if ("EMAIL"...)` di `CashierService` diganti objek `ReceiptChannel` (lihat smell 4).

---

## 2. Temporary Field

**Di mana**
`PaymentProcessor.java`: field `lastChange` (baris 2) hanya diisi pada cabang `CASH` (baris 11) lalu dibaca di `receiptNote()` (baris 36-37). Method lain tidak memakainya.

**Mengapa**
Field ini bermakna hanya setelah `pay` dengan tunai. Untuk kartu dan e-wallet isinya "sisa" dari transaksi sebelumnya. Ada bug laten: kalau sebuah pesanan tunai (kembalian 10000) diikuti pesanan kartu, struk kartu akan ikut mencetak `Kembalian Rp10000`. Skenario `Main` sengaja disusun supaya bug ini tidak terlihat, tetapi tetap salah secara desain. Selain itu, `CashierService` harus memanggil `pay` dulu baru `receiptNote()`: ada ketergantungan urutan yang tidak tertulis.

```java
private int lastChange;          // hanya valid setelah pay() tunai
...
lastChange = order.cashGiven() - due;
...
return lastChange > 0 ? "Kembalian Rp" + lastChange : "";
```

**Bagaimana**
1. Buat record `PaymentResult(String message, int change)` sebagai hasil `pay`.
2. `CashPayment.pay` mengisi `change` sendiri; `CardPayment` dan `EWalletPayment` mengembalikan `change = 0`.
3. Hapus field `lastChange` dan `receiptNote()`.
4. `CashierService` membaca `result.change()` bila lebih dari 0, lalu menambah baris `Kembalian Rp...`.

Nilai yang dulu "dititipkan" di field kini berjalan sebagai nilai kembalian method, jadi tidak ada keadaan sisa antar transaksi.

---

## 3. Refused Bequest

**Di mana**
`Snack.java` baris 1 (`extends Drink`) dan baris 7-8: method `brew()` diwarisi tetapi langsung dibatalkan dengan `throw new UnsupportedOperationException`. Konstruktor juga mengirim `sizeMl = 0` (baris 3), tanda atribut yang tidak relevan. Akibatnya `CashierService` baris 19 harus memeriksa `instanceof Snack` sebelum memanggil `brew()`.

**Mengapa**
Camilan bukan minuman, tetapi mewarisi `Drink` hanya demi memakai `name` dan `price`. Subclass menolak warisan induk (`brew`) dan itu melanggar LSP: kode yang menerima `Drink` tidak aman memanggil `brew()`. Pengecekan `instanceof` adalah bau tambahan akibat desain ini.

```java
class Snack extends Drink {
    @Override
    String brew() {
        throw new UnsupportedOperationException("Camilan tidak diseduh.");
    }
}
```

**Bagaimana (Extract Superclass lalu Pull Down)**
1. Buat kelas abstrak `MenuItem` yang berisi bagian yang benar-benar dimiliki keduanya: `name`, `price`.
2. Tambahkan method `Optional<String> kitchenTicket()` yang secara bawaan mengembalikan `Optional.empty()`.
3. `Drink extends MenuItem` menimpanya dengan `Optional.of("Seduh ...")`; `Snack extends MenuItem` tidak menimpa apa pun, jadi tidak punya tiket dapur dan tidak ada yang "ditolak".
4. `Order` menyimpan `List<MenuItem>`. Method `kitchenTickets()` cukup mengumpulkan tiket yang ada.
5. Hapus `instanceof` dari `CashierService`.

---

## 4. Alternative Classes with Different Interfaces

**Di mana**
`ConsoleReceipt.printReceipt(Order)` (baris 2) dan `EmailReceipt.mailReceipt(String, Order)` (baris 5). Dua kelas melakukan hal yang sama (menyusun struk dari daftar item), tetapi nama dan tanda tangannya berbeda. Perulangan penggabungan nama (`StringBuilder` di console, `List` + `String.join` di email) juga duplikat.

**Mengapa**
Karena antarmukanya tidak seragam, `CashierService` tidak bisa memperlakukan keduanya sama dan terpaksa memakai `if` untuk memilih (baris 27-31). Menambah saluran ketiga (misalnya SMS) berarti menambah cabang baru lagi.

```java
lines.add(email.mailReceipt(order.customerEmail(), order));
lines.add(console.printReceipt(order));
```

**Bagaimana (Extract Interface, Rename Method, Move Method)**
1. Buat interface `ReceiptChannel` dengan `String send(String receiptText)`.
2. `ConsoleChannel` dan `EmailChannel(address)` mengimplementasikannya. Perbedaan hanya di awalan: `EmailChannel` menambah `Email ke <alamat> | `.
3. Susun teks struk sekali di `Order` (`receiptText()` menghasilkan `STRUK #id | item1, item2 | subtotal Rp...`).
4. `Order` menyimpan `ReceiptChannel` lewat konstruktor; `sendReceiptByEmail` dan field `receiptChannel` bertipe `String` dihapus, pemanggil di `Main` cukup memberi `new EmailChannel(...)` atau `new ConsoleChannel()`.
5. `CashierService` tidak lagi memeriksa `"EMAIL"`.

---

## Hasil akhir

Struktur `sol/`: `MenuItem`, `Drink`, `Snack`, `PaymentMethod`, `CashPayment`, `CardPayment`, `EWalletPayment`, `PaymentResult`, `ReceiptChannel`, `ConsoleChannel`, `EmailChannel`, `Order`, `CashierService`, `Main`.

Output awal dan akhir identik. Kelas `PaymentProcessor`, `ConsoleReceipt`, dan `EmailReceipt` sudah hilang. Diagram kelas ada di `diagram.mmd`.

## Jebakan yang sering muncul

- Mengubah `switch` menjadi enum saja (bukan polimorfisme). Ini hanya memindahkan `switch`, bukan menghilangkannya.
- Menghapus `lastChange` tetapi tetap menyimpan kembalian di field kelas lain.
- Membuat `Snack extends Drink` dan menimpa `brew` dengan string kosong: LSP masih terlanggar.
- Urutan baris struk berubah (pembayaran, tiket dapur, kembalian, struk). Cek dengan `fc`.
