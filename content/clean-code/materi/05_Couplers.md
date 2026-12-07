# 5. Couplers

**Couplers** adalah code smell akibat **coupling (ketergantungan) antar-class yang berlebihan**. Satu class terlalu bergantung pada detail internal class lain, sehingga perubahan di satu class berdampak ke class lain dan kode sulit diubah, dipelihara, dan dikembangkan.

**Inti:** hubungan antar-class terlalu erat; batas tanggung jawab dan ketergantungan tidak jelas.

| Smell | Inti | Prinsip | Refactoring utama |
|---|---|---|---|
| Feature Envy | Method lebih banyak memakai data class lain | SRP, Low Coupling | Move Method |
| Inappropriate Intimacy | Class terlalu mengakses detail internal class lain | Encapsulation, Information Hiding, Low Coupling | Move Method/Field, Extract Class, Hide Delegate |
| Message Chain | Rangkaian pemanggilan objek terlalu panjang | Law of Demeter, Low Coupling | Hide Delegate |
| Middle Man | Class hanya meneruskan pemanggilan | KISS, YAGNI | Remove Middle Man |

---

## 5.1 Feature Envy

**Definisi.** Sebuah method lebih banyak mengakses **data atau method dari class lain** dibanding data dan method class tempatnya berada. Artinya method itu kemungkinan lebih cocok berada di class lain.

**Contoh.** `Order.calculateCustomerDiscount()` banyak membaca `Customer.membershipLevel`, `totalPurchase`, `purchaseHistory`. Hitung diskon lebih berkaitan dengan data milik `Customer`.

**Prinsip dilanggar:** **SRP** (method di class yang tidak sesuai tanggung jawabnya), **Low Coupling**.

**Refactoring: Move Method.** Pindahkan method ke class yang paling banyak menyediakan data yang dipakainya. `calculateCustomerDiscount()` pindah dari `Order` ke `Customer`. Jika hanya sebagian method yang "iri", ekstrak bagian itu dulu (**Extract Method**), lalu pindahkan.

```java
// sebelum: CheckInService "iri" pada RoomBooking
private int calculateFee(RoomBooking b) {
    long minutes = ChronoUnit.MINUTES.between(b.startsAt(), b.endsAt());
    long hours = (minutes + 59) / 60;
    return (int) (hours * b.room().hourlyRate());
}
// sesudah: dipindah ke pemilik data
class RoomBooking { int fee() { ... room.chargeFor(billedHours) } }
```

**Uji cepat:** hitung, method ini memanggil `this.` berapa kali dan `lain.` berapa kali? Kalau dominan `lain.`, itu Feature Envy.

---

## 5.2 Inappropriate Intimacy

**Definisi.** Satu class **terlalu mengenal atau mengakses detail internal** class lain: field dan method internal yang seharusnya tidak diakses langsung. Kedua class terlalu erat dan batas tanggung jawabnya kabur.

**Contoh.** Class `CEO` membaca field internal `CMO` langsung. Padahal `CEO` tak perlu tahu bagaimana data `CMO` disimpan.

**Prinsip dilanggar:** **Encapsulation**, **Information Hiding**, **Low Coupling**.

**Refactoring**
1. **Move Method / Move Field**: pindahkan method atau field ke class yang tepat sehingga akses berlebihan tidak perlu.
2. **Extract Class**: bila kedua class erat karena ada tanggung jawab yang bercampur, pisahkan ke class baru.
3. **Hide Delegate / Encapsulate Field**: sediakan method atau interface yang sesuai supaya class lain tidak mengakses detail internal.

```java
// sebelum: CheckInService mengubah field RoomBooking langsung
booking.checkedInAt = arrival;
booking.checkedIn = true;
// sesudah: field private, perilaku milik RoomBooking
booking.checkIn(arrival);
```

**Beda dengan Feature Envy.** *Feature Envy* = **method** salah tempat (ingin pindah). *Inappropriate Intimacy* = **class** terlalu tahu **isi dalam** class lain (field/method internal, bahkan akses dua arah).

---

## 5.3 Message Chain

**Definisi.** Kode memiliki **rangkaian pemanggilan method/akses objek yang terlalu panjang**: `a → b() → c() → d()`. Objek harus menelusuri beberapa objek lain untuk mendapatkan informasi, sehingga bergantung pada struktur internal objek lain.

**Prinsip dilanggar:** **Law of Demeter**, **Low Coupling**.

**Refactoring**
1. **Hide Delegate**: buat method perantara pada class yang relevan sehingga pemanggil tidak perlu tahu rantainya.
   - Daripada `employee.getDepartment().getManager().getName()`, buat `employee.getManagerName()`.
2. **Extract Method**: pisahkan rangkaian panjang ke method tersendiri supaya lebih terstruktur.

> **Catatan materi:** slide menyebut maksimal chain yang diperbolehkan adalah **dua**. Angka itu bukan aturan mutlak Law of Demeter. Yang lebih penting: apakah objek mengakses objek yang memang bagian dari hubungan langsungnya.

```java
// sebelum
String to = booking.member().contact().email();
// sesudah
String to = booking.memberEmail();         // RoomBooking → Member.email() → Contact.email()
```

**Beda dengan Middle Man.** Message Chain: pemanggil **menelusuri** banyak objek (solusi: sembunyikan dengan *Hide Delegate*). Middle Man: sebuah class **hanya meneruskan** (solusi: hapus perantara dengan *Remove Middle Man*). Hide Delegate yang berlebihan bisa melahirkan Middle Man. Jadi jangan membuat delegasi untuk semua hal.

---

## 5.4 Middle Man

**Definisi.** Class yang hanya bertugas **meneruskan/mendelegasikan** pemanggilan method ke class lain tanpa tanggung jawab atau logika tambahan yang berarti.

**Contoh.** `Investor` ingin nama anggota direksi, tetapi lewat `CompanyProfile` yang hanya meneruskan permintaan ke class lain. `CompanyProfile` jadi Middle Man bila sebagian besar tugasnya hanya meneruskan.

**Prinsip dilanggar:** **YAGNI**, **KISS** (lapisan tambahan tidak perlu membuat kode makin rumit).

**Refactoring**
1. **Remove Middle Man**: hapus class perantara, biarkan pemanggil mengakses class yang sebenarnya bekerja.
2. **Inline Method**: bila method hanya meneruskan ke method lain, pindahkan pemanggilannya langsung ke tempat yang butuh, lalu hapus method perantaranya.

```java
// sebelum
class BookingLookup {                         // hanya meneruskan
    private final BookingRepository repository;
    RoomBooking find(String id) { return repository.find(id); }
}
// sesudah: CheckInService memakai BookingRepository langsung; BookingLookup dihapus
```

---

## 5.5 Ringkasan

| Smell | Inti | Prinsip | Refactoring utama |
|---|---|---|---|
| Feature Envy | Method banyak memakai data class lain | SRP, Low Coupling | Move Method |
| Inappropriate Intimacy | Class terlalu banyak mengakses detail **internal** class lain | Encapsulation, Information Hiding | Move Method, Extract Class, Hide Delegate |
| Message Chain | Rantai pemanggilan objek terlalu panjang | Law of Demeter, Low Coupling | Hide Delegate |
| Middle Man | Class hanya meneruskan pemanggilan | KISS, YAGNI | Remove Middle Man |

- **Feature Envy:** method di class yang kurang tepat karena lebih banyak memakai data class lain.
- **Inappropriate Intimacy:** class terlalu mengenal dan mengakses detail internal class lain.
- **Message Chain:** pemanggilan objek lewat rangkaian yang terlalu panjang.
- **Middle Man:** class hanya menjadi perantara.

> **Pasangan yang bertolak belakang:** Message Chain dan Middle Man. Obat yang satu (Hide Delegate) kalau berlebihan menciptakan yang lain (Middle Man). Obat Middle Man (Remove Middle Man) kalau berlebihan memunculkan Message Chain.
