# K3 - Kunci: Toko Buku Online (Change Preventers)

> Kerjakan `soal.md` dulu. Buka berkas ini hanya untuk mencocokkan jawaban.

## Peta cepat

| # | Smell | Lokasi utama (orig) | Teknik perbaikan |
|---|---|---|---|
| 1 | Divergent Change | `OrderManager.checkout` 7-40 | Extract Class (`DiscountPolicy`, `TaxPolicy`, `InvoiceFormatter`, `AuditLog`) |
| 2 | Shotgun Surgery | PPN 11% di `OrderManager` 18 dan 34, `CartPreview` 4, `SalesReport` 7 | Move Method / Extract Class (`TaxPolicy`) |
| 3 | Parallel Inheritance Hierarchies | `Product` vs `Delivery` (3 kelas di tiap sisi) | Move Method, hapus hierarki `Delivery` |

---

## 1. Divergent Change

**Di mana**
`OrderManager.java`, method `checkout` (baris 7-40) dan kelas `OrderManager` secara umum. Satu method mengerjakan lima hal: diskon (10-16), pajak (18), ongkos kirim (20-23), penyusunan teks invoice (27-36), dan pencatatan audit (38).

**Mengapa**
Kelas ini berubah karena banyak alasan berbeda: kebijakan diskon baru, tarif pajak naik, format invoice diganti, atau audit perlu field tambahan. Setiap perubahan itu mengedit method yang sama, jadi risiko merusak bagian lain tinggi. Ini pelanggaran SRP dan OCP. Satu kelas, banyak alasan untuk berubah, itulah ciri Divergent Change.

```java
int discount = 0;
if (order.member()) { discount = subtotal * 5 / 100; }
if (order.items().size() >= 3) { discount += 2000; }
int tax = subtotal * 11 / 100;
...
lines.add("INVOICE #" + order.id());
...
auditLog.add("order " + order.id() + " total " + total);
```

**Bagaimana (Extract Class)**
1. Pindahkan blok diskon ke `DiscountPolicy.discountFor(order)`, bilangan ajaibnya menjadi konstanta (`MEMBER_PERCENT`, `BULK_MIN_ITEMS`, `BULK_DISCOUNT`).
2. Pindahkan pajak ke `TaxPolicy` (lihat smell 2).
3. Pindahkan perhitungan ongkir ke `Order.shippingTotal()`.
4. Pindahkan penyusunan teks ke `InvoiceFormatter.format(order, price)`.
5. Pindahkan log ke `AuditLog.recordOrder(id, total)`.
6. Kumpulkan angka-angka tadi dalam record `PriceBreakdown(subtotal, discount, tax, shipping)` dengan method `total()`.
7. `OrderManager.checkout` tinggal merangkai: hitung `PriceBreakdown`, catat log, kembalikan invoice. Kolaborator dimasukkan lewat konstruktor.

---

## 2. Shotgun Surgery

**Di mana**
Aturan "PPN 11 persen" tertulis di empat titik di tiga kelas:
- `OrderManager.java` baris 18 (`subtotal * 11 / 100`)
- `OrderManager.java` baris 34 (teks `"PPN 11%: Rp"`)
- `CartPreview.java` baris 4 (`subtotal * 11 / 100`)
- `SalesReport.java` baris 7 (`order.subtotal() * 11 / 100`)

**Mengapa**
Kalau pemerintah menaikkan PPN menjadi 12 persen, kita harus membuka tiga berkas dan mengubah empat tempat. Satu saja terlewat, maka invoice, estimasi keranjang, dan laporan akan menampilkan angka yang saling bertentangan. Satu perubahan kecil menuntut banyak suntingan kecil di banyak kelas: itu Shotgun Surgery.

```java
int tax = subtotal * 11 / 100;                       // OrderManager
int tax = subtotal * 11 / 100;                       // CartPreview
collected += order.subtotal() * 11 / 100;            // SalesReport
lines.add("PPN 11%: Rp" + tax);                      // OrderManager (teks)
```

**Bagaimana (Extract Class lalu Move Method)**
1. Buat `TaxPolicy` dengan konstanta `RATE_PERCENT = 11` dan method `taxOn(int amount)`.
2. `OrderManager`, `CartPreview`, dan `SalesReport` menerima `TaxPolicy` lewat konstruktor dan memanggil `taxOn`.
3. Teks label di invoice memakai `TaxPolicy.RATE_PERCENT`, jadi ikut berubah otomatis.
4. Kini perubahan tarif cukup satu angka di satu berkas.

Hasil akhir harus tetap identik: `Estimasi keranjang #1: Rp444000`, `INVOICE #1 TOTAL Rp436000`, `Laporan: 2 pesanan, PPN terkumpul Rp102300`.

---

## 3. Parallel Inheritance Hierarchies

**Di mana**
Dua hierarki yang tumbuh berbarengan:
- `Product` -> `PhysicalBook`, `EBook`
- `Delivery` -> `PhysicalDelivery`, `DigitalDelivery`

Penghubungnya `Product.createDelivery()` (baris 18) yang dioverride di `PhysicalBook` (baris 14) dan `EBook` (baris 7). Setiap `Delivery` juga menyimpan referensi balik ke produknya (`PhysicalDelivery` 2, `DigitalDelivery` 2).

**Mengapa**
Setiap kali ada jenis produk baru (misalnya `AudioBook`), kita wajib membuat subclass produk dan subclass pengiriman pasangannya. Lupa salah satu membuat program gagal pada saat jalan. `PhysicalDelivery` hanya membaca `weightGram` milik `PhysicalBook`: tanda kelas ini mengurusi data yang bukan miliknya.

```java
abstract Delivery createDelivery();                 // Product
return new PhysicalDelivery(this);                  // PhysicalBook
int shippingCost() { return 9000 + (book.weightGram() / 500) * 3000; }  // PhysicalDelivery
```

**Bagaimana (Move Method, Inline Class)**
1. Pindahkan `shippingCost()` dan `describe()` ke subclass produk yang sesuai; di `Product` menjadi `shippingCost()` dan `deliveryLabel()` (abstrak).
2. `PhysicalBook.shippingCost()` memakai `weightGram` miliknya sendiri; konstanta ongkir diberi nama (`BASE_SHIPPING`, `PER_HALF_KILO`, `HALF_KILO_GRAM`).
3. `EBook.shippingCost()` mengembalikan 0.
4. Hapus `createDelivery()` dan seluruh hierarki `Delivery`, `PhysicalDelivery`, `DigitalDelivery`.
5. Pemanggil mengubah `item.createDelivery().shippingCost()` menjadi `item.shippingCost()`.

---

## Hasil akhir

Struktur `sol/`: `Product`, `PhysicalBook`, `EBook`, `Order`, `OrderManager`, `TaxPolicy`, `DiscountPolicy`, `PriceBreakdown`, `InvoiceFormatter`, `AuditLog`, `CartPreview`, `SalesReport`, `Main`. Berkas `Delivery`, `PhysicalDelivery`, `DigitalDelivery` sudah hilang. Output awal dan akhir identik.

## Jebakan yang sering muncul

- Hanya menaruh `11` pada konstanta di satu kelas, tetapi `CartPreview` dan `SalesReport` masih menghitung sendiri.
- Lupa label `"PPN 11%"` di invoice. Angka dalam teks juga bagian dari aturan.
- Memindahkan `Delivery` menjadi enum tetapi tetap memakai `switch`, hasilnya Switch Statement baru.
- Pembulatan: `subtotal * 11 / 100` memakai pembagian bilangan bulat. Mengubah urutan operasi (`subtotal / 100 * 11`) mengubah hasil.
