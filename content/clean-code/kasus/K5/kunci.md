# K5 - Kunci: Stok Toko Kelontong (Dispensables)

> Kerjakan `soal.md` dulu. Buka berkas ini hanya untuk mencocokkan jawaban.

## Peta cepat

| # | Smell | Lokasi utama (orig) | Teknik perbaikan |
|---|---|---|---|
| 1 | Comments | `StockService` 12, 21, 26; `ReportGenerator` 11, 20; `Exporter` 4 | Rename Method, Extract Method, hapus komentar |
| 2 | Duplicate Code | `StockService.tv` 13-19 vs `ReportGenerator` 6-9; ambang `< 5` di `StockService` 23 dan `ReportGenerator` 13 | Extract Method, Move Method |
| 3 | Data Class | `Item.java` 1-35 | Move Method (perilaku masuk ke `Item`) |
| 4 | Dead Code | `StockService.lastRun` 6, `ReportGenerator.legacyReport` 20-23, parameter `note` dan `currency` | Remove Dead Code, Remove Parameter |
| 5 | Lazy Class | `RupiahFormatter.java` 1-5 | Inline Class |
| 6 | Speculative Generality | `Exporter.java` 3-9 (hook `beforeExport`, parameter `currency`) | Collapse Hierarchy |

---

## 1. Comments

**Di mana**
- `StockService.java` baris 12 (`// menghitung total nilai...`), 21 (`// true kalau stok kurang dari 5`), 26 (`// menambah stok barang`).
- `ReportGenerator.java` baris 11 (`// daftar barang yang stoknya menipis`) dan 20 (`// laporan versi lama...`).
- `Exporter.java` baris 4 (`// hook untuk kebutuhan format lain nanti`).

**Mengapa**
Komentar di sini menambal nama yang buruk. Method `tv()` dan `f(Item i)` perlu penjelasan karena namanya tidak bermakna; begitu nama diperbaiki, komentarnya mubazir. Komentar sering juga menjadi usang bila kode berubah. Di sini komentar baris 20 ("sudah tidak dipakai") bahkan mengakui bahwa kodenya mati.

```java
// menghitung total nilai semua barang di gudang
int tv() { ... }

// true kalau stok kurang dari 5
boolean f(Item i) { return i.getQty() < 5; }
```

**Bagaimana (Rename Method, Extract Method)**
1. `tv()` menjadi `totalValue()`; `f(Item)` menjadi `Item.isLow()`.
2. Variabel pendek `t` dan `i` diganti `total` dan `item`.
3. Angka `5` menjadi konstanta `LOW_STOCK_LIMIT`, sehingga tidak perlu komentar "kurang dari 5".
4. Hapus komentar yang kini tidak menambah informasi, dan hapus komentar tentang kode mati bersama kodenya.

---

## 2. Duplicate Code

**Di mana**
- Perhitungan nilai stok ada dua kali: `StockService.tv` (baris 14-18) dan `ReportGenerator.report` (baris 6-9). Isinya sama: `price * qty` dijumlah dalam loop.
- Aturan "menipis" (`qty < 5`) ada dua kali: `StockService.f` baris 23 dan `ReportGenerator` baris 13.

**Mengapa**
Kalau ambang stok menipis berubah menjadi 10, salah satu tempat bisa terlewat dan laporan memberi hasil berbeda dengan pengecekan di `Main`. Ini melanggar DRY. Output awal memang konsisten, tetapi hanya karena kebetulan.

```java
for (Item i : items) { t += i.getPrice() * i.getQty(); }   // StockService
for (Item i : items) { t += i.getPrice() * i.getQty(); }   // ReportGenerator
```

**Bagaimana (Extract Method, Move Method)**
1. Buat `Item.value()` (`price * quantity`) dan `Item.isLow()`.
2. Buat `Inventory.totalValue()` dan `Inventory.lowStockItems()` sebagai satu-satunya tempat perulangan.
3. `ReportGenerator.report(Inventory)` memanggil keduanya, tidak mengulang logika.
4. `Main` juga memakai `lowStockItems()` untuk menampilkan baris `Menipis:`.

---

## 3. Data Class

**Di mana**
`Item.java`, seluruh berkas (baris 1-35). Kelas hanya berisi tiga field dan enam getter/setter. Semua perilaku yang seharusnya miliknya (hitung nilai, cek menipis, tambah stok) tersebar di `StockService` dan `ReportGenerator` (baris 16, 23, 28, serta 8, 13).

**Mengapa**
Data dan perilaku yang berkaitan terpisah. Kelas lain terus membongkar `Item` lewat getter lalu menghitung sendiri (mirip Feature Envy). Setter `setName` dan `setPrice` bahkan tidak pernah dipanggil, jadi membuka kemungkinan perubahan tanpa kebutuhan.

```java
void restock(Item item, int amount, String note) {
    item.setQty(item.getQty() + amount);   // logika milik Item ada di StockService
}
```

**Bagaimana (Move Method, Remove Setting Method)**
1. Tambahkan `value()`, `isLow()`, dan `restock(int amount)` di `Item`.
2. Hapus `setName` dan `setPrice` (tidak dipakai), dan `setQty` diganti `restock`.
3. Ganti nama getter menjadi `name()` dan `quantity()` mengikuti gaya kelas lain.
4. Jadikan `name` dan `price` `final`.

---

## 4. Dead Code

**Di mana**
- `StockService.java` baris 6: field `lastRun` tidak pernah dibaca atau ditulis.
- `StockService.restock` baris 27: parameter `note` tidak dipakai (dipanggil dengan `"belanja mingguan"` di `Main` baris 20).
- `ReportGenerator.legacyReport` baris 20-23: tidak dipanggil siapa pun.
- `Exporter.export` baris 8 dan `TextExporter` baris 6: parameter `currency` tidak dipakai (`Main` baris 22 mengirim `"IDR"`).
- `Item.setName` dan `Item.setPrice`: tidak pernah dipanggil.

**Mengapa**
Kode mati membingungkan pembaca (apa gunanya `lastRun`?), menambah beban pemeliharaan, dan tetap ikut dikompilasi. Parameter yang tidak dipakai menipu pemanggil seolah nilainya berpengaruh. Riwayat versi sudah menyimpan versi lama, jadi tidak perlu disimpan di kode.

```java
private String lastRun;                                  // tidak pernah dipakai
String legacyReport(List<Item> items) { ... }            // tidak ada pemanggil
void restock(Item item, int amount, String note) { ... } // note tidak dipakai
```

**Bagaimana (Remove Dead Code, Remove Parameter)**
1. Hapus `lastRun`.
2. Hapus `legacyReport` beserta komentarnya.
3. Hapus parameter `note` dari `restock` dan sesuaikan `Main`.
4. Hapus parameter `currency` dari `export` dan sesuaikan `Main`.
5. Hapus `setName` dan `setPrice`.

Cara memastikan aman: cari referensi (Find Usages atau `grep`), hapus, kompilasi ulang, bandingkan output.

---

## 5. Lazy Class

**Di mana**
`RupiahFormatter.java` baris 1-5: satu method `format` yang hanya mengembalikan `"Rp" + amount`. Dipakai di `Main` baris 13 dan `ReportGenerator` baris 10.

**Mengapa**
Kelas ini tidak melakukan cukup banyak pekerjaan untuk membenarkan keberadaannya, dan setiap pemakaian membuat objek baru (`new RupiahFormatter()`). Biaya memahami satu kelas tambahan lebih besar daripada manfaatnya.

```java
public class RupiahFormatter {
    String format(int amount) { return "Rp" + amount; }
}
```

**Bagaimana (Inline Class)**
1. Ganti setiap `new RupiahFormatter().format(x)` dengan `"Rp" + x`.
2. Hapus berkas `RupiahFormatter.java`.
3. Kompilasi dan bandingkan output.

Jika nanti format uang menjadi rumit (pemisah ribuan, mata uang berbeda), baru dipertimbangkan membuat kembali kelas tersebut. Itu pelajaran dari YAGNI.

---

## 6. Speculative Generality

**Di mana**
`Exporter.java` baris 3-9 dan `TextExporter.java` baris 4: kelas abstrak `Exporter` dengan hook `beforeExport()` (baris 5-6) yang tidak dipanggil di mana pun, parameter `currency` yang tidak dipakai, dan hanya satu subclass.

**Mengapa**
Komentar baris 4 mengakui ("untuk kebutuhan format lain nanti"): hierarki dibuat untuk kebutuhan masa depan yang belum ada. Satu kelas abstrak dengan satu turunan hanya menambah indirection. Ini melanggar YAGNI dan KISS.

```java
public abstract class Exporter {
    // hook untuk kebutuhan format lain nanti
    protected void beforeExport() { }
    abstract String export(List<Item> items, String currency);
}
```

**Bagaimana (Collapse Hierarchy, Remove Parameter)**
1. Gabungkan `Exporter` dan `TextExporter` menjadi satu kelas `StockExporter`.
2. Hapus `beforeExport` dan parameter `currency`.
3. Perbarui `Main` memakai `new StockExporter().export(items)`.
4. Kalau suatu hari butuh CSV atau JSON, ekstrak antarmuka saat itu juga (Extract Interface).

---

## Hasil akhir

Struktur `sol/`: `Item`, `Inventory`, `ReportGenerator`, `StockExporter`, `Main`. Tidak ada komentar tersisa. `StockService`, `RupiahFormatter`, `Exporter`, dan `TextExporter` sudah hilang. Output awal dan akhir identik.

## Jebakan yang sering muncul

- Menghapus komentar saja tanpa memperbaiki nama (`tv`, `f`). Itu bukan perbaikan.
- Menghapus `currency` tetapi lupa menghapus argumen `"IDR"` di `Main` (error kompilasi).
- Mengira Data Class selalu salah: record DTO murni memang boleh. Yang jadi masalah adalah ketika perilaku terkait malah ditaruh di kelas lain.
- Menghapus `legacyReport` tanpa mencari referensi dulu. Selalu cek pemakaian.
