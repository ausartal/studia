# 8. OOP Singkat dan Class Diagram

## 8.1 Ringkasan OOP yang dipakai refactoring

| Konsep | Arti | Kaitan dengan smell |
|---|---|---|
| **Class / Object** | Cetakan dan wujud nyatanya | Large Class, Lazy Class, Data Class |
| **Encapsulation** | Data + perilaku dibungkus, detail disembunyikan (`private`) | Inappropriate Intimacy, Data Class |
| **Inheritance** | Subclass mewarisi superclass (hubungan **is-a**) | Refused Bequest, Parallel Hierarchies |
| **Polymorphism** | Satu pesan, banyak bentuk respons sesuai tipe objek | Switch Statement |
| **Abstraction** | `abstract class` / `interface` menyatakan kontrak | Speculative Generality, Alternative Classes |
| **Composition / has-a** | Objek memiliki objek lain | Replace Inheritance with Delegation |

**Pilih is-a atau has-a:** "Sepeda *adalah* kendaraan berbahan bakar?" Tidak → has-a atau interface terpisah. "Tarif Express *adalah* metode pengiriman?" Ya → implements `ShippingMethod`.

## 8.2 Notasi class diagram (UML)

Sebuah class digambar sebagai kotak tiga bagian: **nama**, **atribut**, **method**.

```
+---------------------+
|   RoomBooking       |   ← nama class (abstract: cetak miring / <<abstract>>)
+---------------------+
| - id: String        |   ← atribut:  visibilitas nama: tipe
| - startsAt: LocalTime|
+---------------------+
| + fee(): int        |   ← method:  visibilitas nama(param): tipeKembali
| ~ isOpenAt(t): bool |
+---------------------+
```

**Visibilitas:** `+` public, `-` private, `#` protected, `~` package (tanpa modifier di Java).
**Stereotip:** `<<interface>>`, `<<abstract>>`, `<<enumeration>>`, `<<record>>`.
**Statis:** garis bawah (di Mermaid ditulis dengan `$` di akhir). **Abstract method:** cetak miring (`*` di Mermaid).

## 8.3 Jenis relasi (hafalkan arah panahnya)

| Relasi | Notasi | Arti | Di Java |
|---|---|---|---|
| **Generalization** (inheritance) | garis, panah segitiga **kosong** ke superclass | is-a | `class B extends A` |
| **Realization** | garis **putus-putus**, segitiga kosong ke interface | implements | `class B implements I` |
| **Association** | garis biasa (bisa panah terbuka) | A mengenal/memakai B (field) | `private B b;` |
| **Aggregation** | garis, belah ketupat **kosong** di sisi "keseluruhan" | has-a longgar, bagian bisa hidup sendiri | `List<Student>` di `Course` |
| **Composition** | garis, belah ketupat **terisi** di sisi "keseluruhan" | has-a kuat, bagian mati bersama induk | `Order` membuat `OrderLine` |
| **Dependency** | garis **putus-putus** + panah terbuka | memakai sementara (parameter, variabel lokal, `new`) | `void print(Booking b)` |

**Multiplicity** (kardinalitas) ditulis di ujung garis: `1`, `0..1`, `*`, `1..*`.

> Cara cepat menentukan relasi dari kode:
> - Ada `extends` → generalization. Ada `implements` → realization.
> - Ada **field** bertipe class lain → association (atau aggregation/composition bila jelas milik/dibuat di dalam).
> - Class lain hanya muncul di **parameter / variabel lokal / return** → dependency.

## 8.4 Mermaid `classDiagram` (cara praktis membuat diagram)

```mermaid
classDiagram
    class ShippingMethod {
        <<interface>>
        +code() String
        +fee(Parcel p) int
        +estimateHours() int
    }
    class RegularShipping
    class ExpressShipping
    class Order {
        -parcel: Parcel
        -method: ShippingMethod
        +total() int
    }
    ShippingMethod <|.. RegularShipping : implements
    ShippingMethod <|.. ExpressShipping : implements
    Order --> ShippingMethod : memakai
    Order *-- Parcel : composition
    Order ..> Notifier : dependency
```

**Contekan sintaks Mermaid**

| Tujuan | Sintaks |
|---|---|
| Inheritance | `Parent <|-- Child` |
| Implements | `Interface <|.. Impl` |
| Association | `A --> B` |
| Aggregation | `Whole o-- Part` |
| Composition | `Whole *-- Part` |
| Dependency | `A ..> B` |
| Multiplicity | `A "1" --> "*" B` |
| Stereotip | `<<interface>>`, `<<abstract>>`, `<<enumeration>>` di dalam kurung class |
| Visibilitas | `+ - # ~` di depan nama |
| Anggota | `+nama: Tipe`, `+method(param) Tipe` |

> Di ujian yang diminta menggambar tangan atau di tool lain, **notasi sama**. Mermaid hanya alat bantu.

## 8.5 Checklist diagram yang benar

Diagram harus **sesuai kode hasil refactoring** (bukan kode awal):

1. Semua class/interface/enum/record yang ada di `src` final muncul. Class yang sudah dihapus (Middle Man, Lazy Class, hook kosong) **tidak boleh** muncul.
2. Class baru hasil Extract Class / Introduce Parameter Object muncul.
3. Atribut dan method utama dengan visibilitas benar (field `private` = `-`).
4. Inheritance dan implements punya arah panah benar (ke superclass/interface).
5. Relasi memakai jenis yang tepat (field → association, parameter → dependency).
6. Nama sama persis dengan kode.
7. Interface/abstract/enum diberi stereotip.

## 8.6 Dari kode ke diagram: contoh

```java
public record LoanPeriod(LocalDate start, LocalDate end) {
    int days() {...}
    boolean overlaps(LoanPeriod other) {...}
}
enum LoanStatus { WAITING, APPROVED }
class LoanRequest {
    private final LoanPeriod period;
    private LoanStatus status;
    Student student;
}
```

```mermaid
classDiagram
    class LoanPeriod { <<record>> +start LocalDate +end LocalDate +days() int +overlaps(LoanPeriod) boolean }
    class LoanStatus { <<enumeration>> WAITING APPROVED }
    class Student
    class LoanRequest { -period LoanPeriod -status LoanStatus }
    LoanRequest --> LoanPeriod
    LoanRequest --> LoanStatus
    LoanRequest --> Student
```

Langkahnya: (1) daftar semua tipe, (2) tulis field dan method penting, (3) tarik relasi dari field dan `extends/implements`, (4) tambah dependency dari parameter/lokal.
