# 3. Object-Orientation Abusers

**Object-Orientation Abusers** adalah code smell yang muncul ketika konsep dasar OOP (class, inheritance, encapsulation, polymorphism) **dipakai dengan cara yang kurang tepat**: berlebihan, salah tempat, atau tidak sesuai fungsinya. Kode jadi tidak mencerminkan objek yang punya tanggung jawab jelas dan saling berkolaborasi.

| Smell | Inti | Prinsip | Refactoring utama |
|---|---|---|---|
| Alternative Classes with Different Interfaces | Fungsi serupa, interface berbeda | DRY, SRP | Rename Methods, Parameterize Method, Extract Superclass |
| Refused Bequest | Subclass mewarisi yang tidak dibutuhkan | LSP, SRP | Replace Inheritance with Delegation |
| Switch Statement | Conditional dipakai menggantikan polymorphism | OCP, SRP | Replace Conditional with Polymorphism |
| Temporary Field | Field hanya dibutuhkan pada kondisi tertentu | KISS, SRP | Extract Class |

---

## 3.1 Alternative Classes with Different Interfaces

**Definisi.** Dua atau lebih class melakukan fungsi/tujuan yang **sama**, tetapi memakai **nama method atau cara pemanggilan yang berbeda**.

**Contoh:** `EmailSender.sendEmail(...)` dan `SmsSender.sendSms(...)`. Tujuannya sama (mengirim pesan), namanya beda, jadi klien tidak bisa menukarnya.

**Prinsip dilanggar:** **DRY** (ada kemungkinan duplikasi fungsi/implementasi). **SRP** dapat dilanggar bila class punya tanggung jawab yang tidak terstruktur, tetapi *perbedaan nama saja tidak otomatis melanggar SRP*.

**Refactoring**
1. **Rename Methods**: samakan nama method di semua class.
2. **Move Method, Add Parameter, Parameterize Method**
   - *Move Method*: pindahkan method ke class yang lebih tepat (terutama bila lebih banyak memakai data class lain).
   - *Add Parameter*: tambah parameter agar signature konsisten dengan method lain.
   - *Parameterize Method*: gabungkan beberapa method yang hampir sama menjadi satu method dengan parameter pembeda.
3. **Extract Superclass**: bila beberapa class berbagi sebagian fungsi, pindahkan bagian sama ke superclass; bagian yang berbeda tetap di subclass (atau buat `interface`).
4. **Hapus class yang tidak diperlukan**: bila setelah diseragamkan dua class ternyata benar-benar sama, gabungkan dan hapus salah satu.

> **Catatan:** menyamakan interface **tidak selalu** berarti semua class harus digabung. Kalau masih punya perilaku khusus, class tetap dipertahankan.

```java
// sebelum
class EmailNotifier { String sendEmail(String address, String msg) {...} }
class SmsNotifier   { void sendSms(String number, String text) {...} }

// sesudah: satu kontrak, implementasi berbeda
interface NotificationChannel { String send(String target, String message); }
class EmailChannel implements NotificationChannel { public String send(String t, String m) {...} }
class SmsChannel   implements NotificationChannel { public String send(String t, String m) {...} }
```

---

## 3.2 Refused Bequest

**Definisi.** Subclass mewarisi superclass tetapi **tidak membutuhkan/tidak memakai** sebagian besar field atau method yang diwariskan. Biasanya karena inheritance dipakai hanya supaya subclass bisa "meminjam" beberapa fungsi superclass, padahal keduanya **tidak punya hubungan is-a**.

**Contoh:** `Penguin extends Bird`, sedangkan `Bird` punya `fly()`. Penguin tidak bisa terbang.

**Tanda-tanda**
- Subclass meng-override method dengan `throw new UnsupportedOperationException()` atau body kosong.
- Subclass tidak memakai field warisan.
- Kalimat "X adalah sebuah Y" terdengar janggal.

**Prinsip dilanggar:** **LSP** (subclass harus bisa menggantikan superclass tanpa mengubah kebenaran perilaku). **SRP** dapat terkait bila superclass bertanggung jawab terlalu luas.

**Refactoring**
1. **Replace Inheritance with Delegation** (bila bukan is-a)
   - Hapus hubungan inheritance.
   - Ganti dengan hubungan **has-a** (asosiasi/komposisi).
   - Class memiliki objek dari class lain dan memakai fungsinya lewat delegasi.
2. **Extract Superclass** (bila ada bagian yang benar-benar dipakai bersama)
   - Buat superclass baru, pindahkan field dan method yang benar-benar dipakai bersama, jadikan class terkait subclass-nya.

**Beda keduanya:** *Replace Inheritance with Delegation* **menghilangkan** inheritance yang tidak tepat. *Extract Superclass* **membuat** superclass baru untuk menampung bagian yang memang dipakai bersama.

```java
// sebelum: sepeda "mewarisi" kendaraan berbahan bakar
class FuelVehicle { void refuel(int liters) {...} void drive() {...} }
class Bicycle extends FuelVehicle {
    @Override void refuel(int l) { throw new UnsupportedOperationException(); }   // menolak warisan
}

// sesudah: bagian bahan bakar dipisah, sepeda tidak ikut mewarisinya
interface Vehicle { void drive(); }
interface FuelPowered { void refuel(int liters); }
class Van implements Vehicle, FuelPowered {...}
class Bicycle implements Vehicle {...}
```

---

## 3.3 Switch Statement

**Definisi.** Banyak `switch` atau `if-else` yang dipakai untuk **memilih perilaku berdasarkan tipe atau status** suatu objek. Masalahnya bukan pada `switch` itu sendiri, tetapi saat conditional dipakai **menggantikan polymorphism**.

**Contoh:** class `Payment` dengan `switch` jenis pembayaran: CreditCard → proses kartu kredit, DebitCard → proses debit, EWallet → proses e-wallet. Semua logika di satu tempat dan dibedakan oleh `switch`.

**Tanda-tanda**
- `switch (type)` atau rantai `if (x.equals("..."))` yang sama muncul di **beberapa method/class**.
- Menambah tipe baru berarti mengedit banyak tempat (efek ke OCP).

**Prinsip dilanggar:** **OCP** (menambah tipe baru memaksa mengubah kode lama), **SRP** (satu class menangani terlalu banyak variasi).

**Refactoring**
1. **Extract Method + Move Method**: pisahkan isi tiap `case` menjadi method, lalu pindahkan ke class yang paling sesuai.
2. **Replace Type Code with Subclasses / State / Strategy** (bila switch membedakan perilaku berdasarkan kode tipe `int`, `String`, atau `enum`)
   - *Subclasses*: subclass untuk setiap tipe, masing-masing punya implementasi sendiri.
   - *State*: objek state mengatur perilaku berdasarkan kondisi objek.
   - *Strategy*: objek strategi memilih algoritma/cara kerja berbeda.
3. **Replace Conditional with Polymorphism**: bila sudah ada struktur inheritance, pindahkan perilaku tiap kondisi ke method yang di-override subclass. Objek menjalankan implementasi sesuai tipenya, tanpa `switch`.
4. **Replace Parameter with Explicit Methods**: bila `switch` hanya memilih aksi sederhana berdasarkan parameter, buat beberapa method terpisah (`start()`, `stop()` menggantikan `execute("start")`).
5. **Introduce Null Object**: bila salah satu `case` hanya mengecek `null`, buat objek khusus "kosong" supaya tidak perlu cek `null` berulang.

**Pilih yang mana?** Kalau perbedaan hanya aksi sederhana → *Replace Parameter with Explicit Methods*. Kalau tiap variasi punya logika, data, atau validasi sendiri → *Replace Type Code with Subclasses / State / Strategy*.

```java
// sebelum
double fee(Order o) {
    switch (o.type) {
        case "REGULAR": return o.weight * 5000;
        case "EXPRESS": return o.weight * 9000 + 10000;
        default: throw new IllegalArgumentException();
    }
}
// sesudah (Strategy / polymorphism)
interface ShippingMethod { double fee(Parcel p); }
class Regular implements ShippingMethod { public double fee(Parcel p) { return p.weight() * 5000; } }
class Express implements ShippingMethod { public double fee(Parcel p) { return p.weight() * 9000 + 10000; } }
// tipe baru = tambah class baru, tidak mengedit kode lama (OCP)
```

---

## 3.4 Temporary Field

**Definisi.** Class punya field yang hanya dibutuhkan atau diisi pada **kondisi tertentu**, bukan atribut yang selalu merepresentasikan objek. Di luar kondisi itu field tidak dipakai atau bernilai `null`.

**Contoh:** class `Order` punya `calculationResult` yang hanya dipakai saat proses hitung diskon.

**Tanda-tanda**
- Field diisi di tengah method lalu dibaca method lain yang dipanggil sesudahnya (state tersembunyi antar-method).
- Banyak pengecekan `if (field != null)`.
- Field tidak masuk akal sebagai "sifat" objek.

**Prinsip dilanggar:** KISS, SRP (berkaitan dengan desain tanggung jawab).

**Refactoring**
1. **Extract Class**: pisahkan temporary field beserta method yang memakainya ke class baru. Hasilnya objek khusus yang menangani proses itu, mirip konsep *Replace Method with Method Object*.
2. **Introduce Null Object**: bila temporary field terkait pengecekan objek kosong yang berulang. *Bukan solusi utama semua kasus*; hanya cocok bila masalahnya memang cek `null`.

**Alternatif yang valid (bila hanya dipakai di satu alur):** jadikan field itu **variabel lokal** atau **parameter**, lalu kembalikan hasilnya dari method (*Replace Temp Field with Local Variable*). Kalau di soal diminta "teknik utama menurut materi", tulis Extract Class, lalu sebut alternatif ini.

```java
// sebelum
class Dispatch {
    private String trackingMessage;          // hanya hidup selama process()
    void process(Order o) { trackingMessage = o.id() + "|" + o.type(); notifyRecipient(o); }
    void notifyRecipient(Order o) { System.out.println(trackingMessage); }
}
// sesudah
class Dispatch {
    void process(Order o) { notifyRecipient(o, buildTracking(o)); }
    private String buildTracking(Order o) { return o.id() + "|" + o.type(); }
    private void notifyRecipient(Order o, String tracking) { System.out.println(tracking); }
}
```

---

## 3.5 Ringkasan dan hal yang perlu diingat

| Smell | Inti | Prinsip | Refactoring utama |
|---|---|---|---|
| Alternative Classes with Different Interfaces | Fungsi sama, cara panggil beda | DRY, SRP | Rename Methods, Parameterize Method, Extract Superclass |
| Refused Bequest | Subclass mewarisi sesuatu yang tidak dibutuhkan | LSP, SRP | Replace Inheritance with Delegation |
| Switch Statement | Conditional menggantikan polymorphism | OCP, SRP | Replace Conditional with Polymorphism |
| Temporary Field | Field hanya dipakai pada kondisi tertentu | KISS, SRP | Extract Class |

- **Alternative Classes:** fungsinya sama, cara memanggilnya berbeda.
- **Refused Bequest:** subclass mewarisi sesuatu yang sebenarnya tidak dibutuhkan.
- **Switch Statement:** conditional dipakai untuk menggantikan polymorphism.
- **Temporary Field:** field hanya dipakai pada kondisi tertentu, bukan atribut yang selalu dibutuhkan objek.
