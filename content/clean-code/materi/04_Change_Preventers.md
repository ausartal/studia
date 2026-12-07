# 4. Change Preventers

**Change Preventers** adalah code smell yang muncul ketika desain kode membuat **perubahan di satu bagian sistem memaksa perubahan di bagian lain**. Perubahan yang seharusnya sederhana jadi menyebar ke banyak class atau file.

**Inti:** tanggung jawab atau logika tidak ditempatkan dengan tepat.

| Smell | Inti | Prinsip | Refactoring utama |
|---|---|---|---|
| Divergent Change | Satu class berubah karena banyak alasan berbeda | SRP | Extract Class |
| Shotgun Surgery | Satu perubahan memaksa mengedit banyak class | DRY, SRP | Move Method, Move Field, Inline Class |
| Parallel Inheritance Hierarchies | Tambah subclass di satu hierarki, hierarki lain ikut | DRY, OCP | Move Method, Move Field, hubungkan kedua hierarki |

---

## 4.1 Divergent Change

**Definisi.** Satu class harus **sering diubah untuk berbagai alasan berbeda**. Misalnya satu class menangani aturan bisnis, validasi, perhitungan, logging, dan integrasi sekaligus. Tiap requirement yang berubah memaksa memodifikasi method berbeda **di class yang sama**.

**Contoh.** `LibraryService` berisi: validasi peminjaman, perhitungan denda, penyimpanan data, pengiriman notifikasi.
- Aturan denda berubah → bagian perhitungan diubah.
- Aturan validasi berubah → bagian validasi diubah.

**Prinsip dilanggar:** **SRP** (satu class seharusnya punya satu alasan utama untuk berubah).

**Refactoring**
1. **Extract Class**: pisahkan tanggung jawab yang berbeda ke class masing-masing.
   - `Validator` → validasi
   - `FineCalculator` → perhitungan denda
   - `BorrowRepo` → penyimpanan data
   - `Notifier` → notifikasi
   
   `LibraryService` kemudian hanya menjadi **orkestrator** alur proses.
2. **Extract Superclass / Extract Subclass** bila ada perilaku yang bisa dikelompokkan lewat inheritance.

**Intinya:** pisahkan tanggung jawab yang punya alasan perubahan berbeda.

**Cara cek di ujian:** tulis daftar "alasan berubah": *"Jika kebijakan X berubah, method A diubah. Jika Y berubah, method B diubah, keduanya di class yang sama."*

---

## 4.2 Shotgun Surgery

**Definisi.** Satu perubahan kecil memaksa kita **mengubah banyak class atau file sekaligus**, karena logika atau data yang sama tersebar di banyak tempat.

**Contoh.** Denda keterlambatan Rp1.000/hari berubah menjadi Rp1.500/hari. Angka itu tertulis di `BorrowService`, `MemberProfileService`, `ReportService`, dan class lain.

**Prinsip dilanggar:** **DRY** (logika/data duplikat di banyak tempat) dan **SRP** (perilaku yang seharusnya terpusat justru tersebar).

**Refactoring**
1. **Move Method + Move Field**
   - *Move Method*: pindahkan method ke class yang paling tepat sehingga logika berada di satu tempat.
   - *Move Field*: pindahkan field ke class yang paling tepat agar data tidak tersebar.
2. **Inline Class**: bila setelah pemindahan, class asal nyaris kosong atau tak punya tanggung jawab jelas, gabungkan isinya ke class lain dan hapus class itu.

**Intinya:** pusatkan logika/data yang tersebar ke class yang tepat sehingga perubahan cukup di satu tempat.

```java
// sebelum: aturan denda tersebar
class BorrowService { int fine(int days) { return days * 1000; } }
class ReportService { int fine(int days) { return days * 1000; } }
class MemberProfile { int fine(int days) { return days * 1000; } }

// sesudah: satu sumber kebenaran
class FinePolicy { static final int PER_DAY = 1500; int fine(int days) { return days * PER_DAY; } }
// BorrowService, ReportService, MemberProfile memakai FinePolicy
```

---

## 4.3 Parallel Inheritance Hierarchies

**Definisi.** Menambah subclass pada **satu hierarki** mengharuskan menambah subclass yang **bersesuaian** pada hierarki lain. Dua struktur inheritance tumbuh paralel dan saling bergantung.

**Contoh.**
- Hierarki Jabatan: `JabatanManager`, `JabatanStaff`.
- Hierarki Milestone: `MilestoneManager`, `MilestoneStaff`.

Menambah `JabatanCEO` berarti juga harus menambah `MilestoneCEO`.

**Prinsip dilanggar:** **DRY** (struktur/perilaku terduplikasi di hierarki berbeda) dan **OCP** (penambahan variasi memaksa mengubah struktur yang sudah ada).

**Cara menghapusnya**
1. **Hubungkan dua hierarki**: buat satu hierarki **mereferensikan objek** dari hierarki lain, bukan membuat subclass yang bersesuaian. Contoh: class `Milestone` memiliki referensi ke objek `Jabatan`.
2. **Move Method dan Move Field**: pindahkan method dan field dari hierarki duplikat ke class utama/class yang lebih tepat.
3. **Hapus hierarki duplikat**: setelah perilaku dan data pindah, hapus class yang tak diperlukan.

```java
// sebelum: dua hierarki paralel
abstract class Workshop { abstract int baseFee(); }
class CodingWorkshop extends Workshop {...}
class DesignWorkshop extends Workshop {...}
abstract class AdmissionPass { abstract int discount(); }
class CodingPass extends AdmissionPass {...}      // tiap tambah workshop → tambah pass
class DesignPass extends AdmissionPass {...}

// sesudah: satu hierarki dihapus, diganti referensi
class Workshop { String name; int baseFee; }
class AdmissionPass { Workshop workshop; Attendee attendee; int fee() {...} }
```

---

## 4.4 Ringkasan dan pembeda (penting!)

| Smell | Inti | Prinsip | Refactoring utama |
|---|---|---|---|
| Divergent Change | Satu class berubah karena berbagai alasan | SRP | Extract Class |
| Shotgun Surgery | Satu perubahan memaksa edit banyak class/file | DRY, SRP | Move Method, Move Field, Inline Class |
| Parallel Inheritance Hierarchies | Tambah subclass di satu hierarki → tambah di hierarki lain | DRY, OCP | Move Method, Move Field, hubungkan hierarki |

Ketiganya soal kesulitan melakukan perubahan, tetapi sumbernya berbeda:

- **Divergent Change:** *satu class, banyak alasan berubah.* (arah: 1 class → banyak alasan)
- **Shotgun Surgery:** *satu perubahan, banyak class diedit.* (arah: 1 alasan → banyak class)
- **Parallel Inheritance Hierarchies:** *tambah subclass di satu hierarki memaksa tambah subclass di hierarki lain.*

> Divergent Change dan Shotgun Surgery adalah **kebalikan**. Divergent diobati dengan **memecah** (Extract Class). Shotgun diobati dengan **menyatukan** (Move Method/Field, Inline Class).
