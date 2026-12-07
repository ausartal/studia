# 2. Bloaters

**Bloaters** adalah kategori code smell yang muncul ketika **ukuran** kode, method, atau class menjadi terlalu besar dan kompleks seiring waktu. Akibatnya kode sulit dibaca, dipahami, dimodifikasi, dan dikembangkan.

**Inti:** setiap method dan class harus punya tujuan dan tanggung jawab yang jelas supaya tidak terus membengkak.

| Smell | Masalah | Solusi utama |
|---|---|---|
| Long Method | Method terlalu panjang | Extract Method |
| Large Class | Class terlalu besar | Extract Class |
| Long Parameter List | Parameter terlalu banyak | Introduce Parameter Object |
| Primitive Obsession | Terlalu bergantung pada tipe primitif | Replace Data Value with Object |
| Data Clumps | Sekumpulan data sering muncul bersama | Extract Class |

---

## 2.1 Long Method

**Definisi.** Method dengan terlalu banyak baris atau terlalu banyak proses di dalamnya. Umumnya method **lebih dari 10 baris** mulai perlu diperhatikan, tetapi jumlah baris bukan batas mutlak. Long Method masih bisa diterima bila isinya algoritma yang memang tidak bisa dipecah tanpa mengurangi kejelasan.

**Tanda-tanda**
- Satu method melakukan beberapa hal: validasi, hitung, simpan, cetak, kirim notifikasi.
- Ada komentar yang membagi method menjadi "bagian-bagian" (itu tanda kandidat method baru).
- Banyak variabel sementara dan percabangan bertingkat.

**Prinsip dilanggar:** KISS, SRP.

**Refactoring**
1. **Extract Method**: pisahkan potongan kode menjadi method baru sesuai tanggung jawabnya.
2. **Replace Temp with Query**: ganti variabel sementara dengan method yang mengembalikan nilainya.
3. **Introduce Parameter Object**: kelompokkan parameter yang berkaitan menjadi object.
4. **Preserve Whole Object**: kirim seluruh object, bukan nilai atributnya satu per satu.

**Contoh berbau**
```java
void checkout(Order o) {
    if (o.items.isEmpty()) throw new IllegalStateException("kosong");
    int subtotal = 0;
    for (Item i : o.items) subtotal += i.price * i.qty;
    int discount = o.member ? subtotal / 10 : 0;
    int total = subtotal - discount;
    System.out.println("Total: " + total);
    mailer.send(o.email, "Pesanan Anda " + total);
}
```

**Sesudah (Extract Method)**
```java
void checkout(Order o) {
    validate(o);
    int total = totalAfterDiscount(o);
    print(total);
    notifyCustomer(o, total);
}
private void validate(Order o) { if (o.items.isEmpty()) throw new IllegalStateException("kosong"); }
private int totalAfterDiscount(Order o) { int s = subtotal(o); return s - discountFor(o, s); }
```
`checkout` kini terbaca seperti daftar langkah. Setiap langkah punya satu tanggung jawab.

**Jebakan ujian:** jangan hanya menyebut "baris banyak". Sebut juga **proses apa saja** yang bercampur di dalamnya (bukti), dan **method baru apa saja** yang kamu ekstrak (langkah refactoring).

---

## 2.2 Large Class

**Definisi.** Class dengan terlalu banyak atribut (field), method, atau tanggung jawab sehingga besar dan kompleks. Mirip Long Method tetapi pada level class.

**Tanda-tanda**
- Satu class mengurus banyak hal: validasi, perhitungan, penyimpanan, laporan, notifikasi.
- Field dan method terbagi ke "kelompok" yang tidak saling memakai.
- Nama class generik: `Manager`, `Service`, `Handler`, `Util` yang isinya serba ada.

**Prinsip dilanggar:** SRP, KISS.

**Refactoring**
1. **Extract Class**: pindahkan sebagian atribut dan method ke class baru berdasarkan tanggung jawab.
2. **Extract Subclass**: pindahkan bagian ke subclass bila ada perilaku khusus yang hanya dimiliki kelompok tertentu.
3. **Extract Interface**: pisahkan kontrak/operasi tertentu ke interface agar tanggung jawab dan ketergantungan lebih terstruktur.

> **Catatan:** hubungan antarclass setelah refactoring bergantung pada kebutuhan dan studi kasus. Tidak semua class harus punya inheritance.

**Contoh berbau → sesudah**
```java
// sebelum
class StudentService {            // validasi + hitung biaya + simpan + cetak + email
    boolean validate(Student s) {...}
    int tuition(Student s) {...}
    void save(Student s) {...}
    void printReport(Student s) {...}
    void sendMail(Student s) {...}
}
// sesudah: tiap tanggung jawab punya class
class StudentValidator { boolean validate(Student s) {...} }
class TuitionCalculator { int tuition(Student s) {...} }
class StudentRepository { void save(Student s) {...} }
class StudentMailer { void send(Student s) {...} }
class StudentService {            // orkestrator
    void enroll(Student s) { if (validator.validate(s)) { repo.save(s); mailer.send(s); } }
}
```

**Beda dengan Divergent Change.** Large Class dilihat dari **ukuran/campuran isi** sekarang. Divergent Change dilihat dari **sejarah perubahan**: class itu sering diedit karena alasan berbeda-beda. Keduanya sering muncul bersama dan obatnya sama (Extract Class).

---

## 2.3 Long Parameter List

**Definisi.** Method dengan jumlah parameter terlalu banyak. Umumnya **lebih dari empat parameter** mulai perlu diperhatikan.

**Tanda-tanda**
- Pemanggilan `register("A", "B", "C", 12, 3, true, false)` sulit dibaca.
- Urutan parameter gampang tertukar (terutama bila tipenya sama).
- Beberapa parameter selalu dipakai bersamaan (itu Data Clumps).

**Prinsip dilanggar:** KISS. SRP juga bisa, bila banyaknya parameter menunjukkan tanggung jawab/informasi yang tidak terkelompok dengan baik.

**Refactoring**
1. **Introduce Parameter Object**: kelompokkan parameter yang berkaitan ke dalam object.
2. **Preserve Whole Object**: kirim seluruh object daripada mengambil atributnya satu per satu.
3. **Replace Parameter with Method**: hilangkan parameter yang nilainya sebenarnya bisa didapat lewat pemanggilan method.

**Contoh**
```java
// sebelum
void book(String name, String email, LocalDate start, LocalDate end, int guests, String room) {...}

// sesudah (Introduce Parameter Object)
record Guest(String name, String email) {}
record StayPeriod(LocalDate start, LocalDate end) {}
void book(Guest guest, StayPeriod period, int guests, String room) {...}
```

**Pemilihan solusi:** kalau datanya sudah ada di satu object yang tersedia → **Preserve Whole Object**. Kalau parameternya "berteman" tapi belum punya wadah → **Introduce Parameter Object**. Kalau nilainya bisa dihitung/diambil oleh method itu sendiri → **Replace Parameter with Method**.

---

## 2.4 Primitive Obsession

**Definisi.** Kecenderungan memakai **tipe primitif** (`int`, `String`, `double`, `boolean`) untuk konsep yang sebenarnya punya struktur, karakteristik, atau aturan tersendiri.

**Contoh:** alamat pengguna disimpan sebagai satu `String`, padahal punya jalan, kota, provinsi, dan kode pos. Contoh lain: status pesanan sebagai `String "WAITING"`, nomor telepon `String`, uang `int`.

**Tanda-tanda**
- Konstanta/`String`/`int` dipakai sebagai **kode tipe** (`type == 1`, `status.equals("APPROVED")`).
- Validasi format (email, NIM, nomor HP) tersebar di banyak tempat.
- Ada `String` yang sebenarnya hanya boleh berisi beberapa nilai.

**Prinsip dilanggar:** KISS, SRP, **DbC** (nilai yang punya aturan tidak dijaga dalam satu tempat).

**Refactoring**
1. **Replace Data Value with Object**: ganti nilai primitif dengan object yang merepresentasikan konsep itu.
2. **Replace Type Code with Class**: ganti kode tipe primitif dengan class khusus (bisa `enum`).
3. **Replace Type Code with Subclasses**: pakai subclass bila tiap tipe punya perilaku berbeda.

**Contoh**
```java
// sebelum
String status = "WAITING";
if (status.equals("WAITING")) {...}      // salah ketik "WATING" tidak ketahuan compiler

// sesudah (Replace Type Code with Class → enum)
enum LoanStatus { WAITING, APPROVED }
LoanStatus status = LoanStatus.WAITING;

// Replace Data Value with Object: aturan email dijaga di satu tempat
record Email(String value) {
    Email { if (!value.contains("@")) throw new IllegalArgumentException("email tidak valid"); }
}
```

**Beda dengan Data Clumps.** Primitive Obsession: **satu konsep** dipecah/dipalsukan memakai primitif. Data Clumps: **beberapa nilai** yang selalu bepergian bersama.

---

## 2.5 Data Clumps

**Definisi.** Sekumpulan data yang saling berkaitan dan cenderung muncul atau dipakai **bersamaan** di beberapa tempat (class atau method). Data itu sebenarnya satu konsep.

**Contoh:** parameter `street, city, province, postalCode` muncul bersama di banyak method.

**Uji cepat:** hapus salah satu item dari kumpulan itu. Kalau yang lain jadi tidak masuk akal, berarti itu *clump*. (`startDate` tanpa `endDate` tidak berarti, jadi itu satu konsep: periode.)

**Prinsip dilanggar:** KISS, SRP (bila data satu konsep tidak dikelompokkan).

**Refactoring**
1. **Extract Class**: kelompokkan data berkaitan ke class baru.
2. **Introduce Parameter Object**: gabungkan sekumpulan parameter yang sering muncul bersama ke dalam object.

**Contoh**
```java
// sebelum: startDate + endDate muncul di mana-mana
boolean overlaps(LocalDate s1, LocalDate e1, LocalDate s2, LocalDate e2) {...}
int days(LocalDate start, LocalDate end) {...}

// sesudah: konsepnya jadi class, perilakunya ikut pindah
record LoanPeriod(LocalDate start, LocalDate end) {
    int days() { return (int) ChronoUnit.DAYS.between(start, end) + 1; }
    boolean overlaps(LoanPeriod other) { return !end.isBefore(other.start) && !start.isAfter(other.end); }
}
```

---

## 2.6 Ringkasan dan pembeda Bloaters

| Smell | Kalimat kunci | Refactoring utama |
|---|---|---|
| Long Method | Satu method mengerjakan banyak proses | Extract Method |
| Large Class | Satu class memikul banyak tanggung jawab | Extract Class |
| Long Parameter List | Parameter terlalu banyak (lebih dari 4) | Introduce Parameter Object |
| Primitive Obsession | Konsep dipalsukan dengan tipe primitif | Replace Data Value with Object |
| Data Clumps | Data yang sama selalu bersama | Extract Class |

**Ingat:** Long Parameter List adalah **gejala di signature**, Data Clumps adalah **gejala di data**, Primitive Obsession adalah **gejala di tipe**. Ketiganya sering muncul di method yang sama dan obatnya saling beririsan (membuat object baru).
