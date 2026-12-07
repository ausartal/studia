# 6. Dispensables

**Dispensables** adalah code smell karena ada **bagian kode yang sebenarnya tidak diperlukan**. Kalau bagian itu dihapus, kode jadi lebih bersih, sederhana, mudah dibaca, dan mudah dipahami **tanpa mengubah fungsionalitas program**.

**Inti:** ada elemen kode yang tidak memberi manfaat berarti, keberadaannya justru menambah kompleksitas.

| Smell | Inti | Prinsip | Refactoring utama |
|---|---|---|---|
| Comments | Komentar menutupi kode yang penamaannya tidak jelas | Clean Code, KISS | Rename Variable/Method |
| Duplicate Code | Implementasi sama ditulis berulang | DRY | Extract Method, Pull Up Method |
| Data Class | Class hanya menyimpan data | Encapsulation, Information Hiding | Move Method, Encapsulate Field |
| Dead Code | Kode tidak digunakan | Clean Code | Remove Dead Code |
| Lazy Class | Class terlalu sedikit fungsinya | KISS, YAGNI | Inline Class |
| Speculative Generality | Kode untuk kebutuhan masa depan yang belum tentu terjadi | YAGNI, KISS | Collapse Hierarchy, Inline Class, Remove Parameter |

---

## 6.1 Comments

**Definisi.** Komentar menjadi smell ketika dipakai untuk **menjelaskan kode yang sulit dipahami** karena penamaan variabel, method, atau struktur kode tidak bermakna. Komentar semestinya memberi informasi tambahan yang tidak bisa dijelaskan oleh kode, bukan menggantikan penamaan dan struktur yang baik.

```java
// Menghitung total harga
int x = a * b;                      // butuh komentar karena nama buruk

int totalPrice = quantity * price;  // jelas tanpa komentar
```

**Prinsip yang berkaitan:** Clean Code (kode menjelaskan dirinya), KISS.

**Refactoring**
1. **Rename Variable**: ganti nama variabel yang tidak bermakna.
2. **Rename Method**: ganti nama method sehingga tujuan/perilakunya jelas tanpa komentar.
3. **Extract Method / Decompose Conditional** (sering dibutuhkan): kondisi rumit yang diberi komentar dijadikan method ber-nama jelas (`isReportable()`).

> **Catatan:** bukan berarti semua komentar harus dihapus. Komentar yang menjelaskan **alasan (why)**, konteks khusus, atau keputusan teknis yang tidak terlihat dari kode tetap berguna. Yang jadi smell adalah komentar yang menjelaskan **apa (what)** karena kodenya buruk.

```java
// sebelum
// Masukkan hanya setoran terverifikasi, tidak dibatalkan, dan bernilai positif.
return !(!d.verified() || d.cancelled() || d.weightKg() <= 0 || d.credit() <= 0);
// sesudah
return d.isReportable();     // isReportable() = verified && !cancelled && weightKg > 0 && credit() > 0
```

---

## 6.2 Duplicate Code

**Definisi.** Beberapa bagian kode punya implementasi **hampir sama atau identik** di beberapa tempat. Logika yang sama harus dipelihara di lebih dari satu lokasi.

**Contoh.** `AdminService` dan `UserService` punya method hitung total harga yang sama. Rumus berubah → dua tempat harus diubah.

**Prinsip dilanggar:** **DRY**.

**Refactoring**
1. **Extract Method**: pisahkan kode yang berulang menjadi satu method, panggil dari banyak tempat.
2. **Pull Up Method**: bila method sama ada di beberapa subclass, naikkan ke superclass.
3. **Extract Class**: bila bagian yang sama punya tanggung jawab tersendiri, pisahkan ke class baru yang dipakai class lain.

```java
// sebelum
int total1 = 0; for (ReportRow r : rows) total1 += r.credit();   // di ReportService
int total2 = 0; for (ReportRow r : rows) total2 += r.credit();   // di CsvExporter
// sesudah
static int totalCredit(List<ReportRow> rows) { return rows.stream().mapToInt(ReportRow::credit).sum(); }
```

**Intinya:** satukan implementasi yang berulang agar perubahan cukup di satu tempat. Waspadai juga *kode yang tampak beda tetapi maksudnya sama* (misalnya dua gaya cek rentang tanggal).

---

## 6.3 Data Class

**Definisi.** Class yang fungsinya **hanya menyimpan data** beserta getter/setter sederhana. Tidak punya perilaku untuk mengelola datanya; data biasanya diproses oleh class lain.

**Prinsip yang berkaitan:** Encapsulation (data dan perilaku terkait dikelola bersama), Information Hiding, SRP.

**Refactoring**
1. **Move Method**: pindahkan method/logika yang berkaitan dengan data itu ke Data Class bila memang tanggung jawabnya.
2. **Encapsulate Field**: lindungi akses langsung ke field (jadikan `private`) dan sediakan method yang sesuai.
3. **Extract Method**: pisahkan logika pengelolaan data menjadi method sendiri sehingga perilaku class jelas.

> **Intinya:** Data Class **tidak selalu buruk** (misalnya DTO murni). Smell muncul ketika class hanya menyimpan data, sementara perilaku yang seharusnya jadi tanggung jawabnya justru **tersebar di class lain**.

```java
// sebelum: logika periode ada di service, ReportPeriod hanya "kantong data"
public record ReportPeriod(LocalDate start, LocalDate end) {}
// service: !d.isBefore(p.start()) && !d.isAfter(p.end())

// sesudah: perilaku pindah ke pemilik data
public record ReportPeriod(LocalDate start, LocalDate end) {
    boolean contains(LocalDate d) { return !d.isBefore(start) && !d.isAfter(end); }
    String title() { return "Laporan setoran " + start + " s.d. " + end; }
}
```

---

## 6.4 Dead Code

**Definisi.** Kode yang sudah **tidak digunakan** atau tidak lagi berfungsi dalam program karena usang (*obsolete*). Bisa berupa **variabel, parameter, field, method, atau class**.

**Cara membuktikan** (ini yang dinilai di ujian): telusuri **titik masuk program** (`main`), lalu cari semua pemanggil. Tunjukkan bahwa tidak ada alur dari `main` yang menjangkau kode itu.

**Refactoring: Remove Dead Code.** Hapus variabel, parameter, field, method, atau class yang tidak digunakan (jangan lupa `import` yang ikut tidak terpakai). Riwayat versi (Git) tetap menyimpan kodenya bila suatu hari dibutuhkan.

**Intinya:** hapus kode yang tidak lagi berkontribusi pada fungsionalitas program.

---

## 6.5 Lazy Class

**Definisi.** Class dengan fungsionalitas **sangat sedikit** atau hampir tidak dipakai, sehingga keberadaannya tidak sebanding dengan kompleksitas yang ditambahkan.

**Contoh.** Startup kecil membuat class `CleaningService` yang hanya punya satu tugas: membersihkan ruangan. Tugas itu bisa jadi tanggung jawab karyawan tanpa class khusus.

**Prinsip yang berkaitan:** KISS, YAGNI.

**Refactoring: Inline Class.** Gabungkan field dan method class yang terlalu sederhana ke class lain yang memakainya atau yang memang bertanggung jawab. Setelah itu hapus class tersebut.

```java
// sebelum
class ReportTitleBuilder { String build(ReportPeriod p) { return "Laporan " + p.start() + " s.d. " + p.end(); } }
// sesudah (Inline Class): ReportPeriod.title(); ReportTitleBuilder dihapus
```

**Beda dengan Middle Man.** Lazy Class: class **kecil** yang nyaris tak berarti. Middle Man: class yang **meneruskan** panggilan ke class lain. Lazy Class bisa saja punya logika kecil sendiri, Middle Man pada dasarnya hanya delegasi.

---

## 6.6 Speculative Generality

**Definisi.** Programmer membuat class, method, variabel, parameter, atau abstraksi tambahan untuk **mengantisipasi kebutuhan masa depan yang belum tentu terjadi** (overengineering / *analysis paralysis*).

**Contoh.** Startup baru akan IPO 5 sampai 10 tahun lagi, tapi programmer sudah membuat banyak class dan method untuk proses IPO padahal aplikasi sekarang belum membutuhkannya.

**Tanda-tanda:** class abstrak/interface dengan satu implementasi saja, hook kosong yang tidak pernah di-override, parameter yang tidak dipakai, method "untuk jaga-jaga".

**Prinsip dilanggar:** **YAGNI**, **KISS**.

**Refactoring**
1. **Collapse Hierarchy**: gabungkan hierarki inheritance yang tidak memberi manfaat berarti (superclass dan subclass tak punya perbedaan perilaku penting).
2. **Inline Class**: gabungkan class yang dibuat sebagai abstraksi tetapi tak punya tanggung jawab tersendiri.
3. **Inline Method**: hapus method perantara yang tak berguna, pindahkan isinya ke pemanggil.
4. **Remove Parameter**: hapus parameter yang tak dipakai atau hanya untuk kebutuhan masa depan.

```java
// sebelum: abstract template dengan satu subclass dan hook kosong
abstract class ExportTemplate {
    final String export(List<Row> r) { validateSettings(); return render(r) + footer(); }
    protected void validateSettings() {}      // tidak pernah di-override
    protected String footer() { return ""; }  // tidak pernah di-override
    protected abstract String render(List<Row> r);
}
class CsvExporter extends ExportTemplate {...}
// sesudah (Collapse Hierarchy): CsvExporter berdiri sendiri, render() jadi export()
```

**Intinya:** jangan mempertahankan kode atau abstraksi hanya karena mungkin dibutuhkan nanti. Buat berdasarkan kebutuhan yang benar-benar ada.

**Beda dengan Lazy Class:** Speculative Generality = *dibuat terlalu umum untuk masa depan*; Lazy Class = *terlalu kecil untuk berdiri sendiri*. Keduanya bisa diobati Inline Class.

---

## 6.7 Ringkasan

| Smell | Inti | Prinsip | Refactoring utama |
|---|---|---|---|
| Comments | Komentar menutupi penamaan yang tidak jelas | Clean Code, KISS | Rename Variable, Rename Method |
| Duplicate Code | Implementasi sama berulang | DRY | Extract Method, Pull Up Method |
| Data Class | Class hanya menyimpan data tanpa perilaku | Encapsulation, Information Hiding | Move Method, Encapsulate Field |
| Dead Code | Kode tidak dipakai | Clean Code | Remove Dead Code |
| Lazy Class | Terlalu sedikit fungsi | KISS, YAGNI | Inline Class |
| Speculative Generality | Dibuat untuk kebutuhan masa depan yang belum tentu terjadi | YAGNI, KISS | Collapse Hierarchy, Inline Class, Remove Parameter |

- **Comments:** komentar menutupi kode yang tidak jelas.
- **Duplicate Code:** ada implementasi yang berulang.
- **Data Class:** class hanya jadi tempat menyimpan data.
- **Dead Code:** kode sudah tidak digunakan.
- **Lazy Class:** fungsi class terlalu sedikit.
- **Speculative Generality:** dibuat untuk kebutuhan masa depan yang belum tentu terjadi.
