# K4 - Kunci: Peminjaman Perpustakaan (Couplers)

> Kerjakan `soal.md` dulu. Buka berkas ini hanya untuk mencocokkan jawaban.

## Peta cepat

| # | Smell | Lokasi utama (orig) | Teknik perbaikan |
|---|---|---|---|
| 1 | Feature Envy | `LoanService.calculateFine` 26-31, `borrow` 13 | Move Method |
| 2 | Inappropriate Intimacy | `Loan.java` 4-10, `LoanService` 13, 20-21, `Main` 22-23 | Encapsulate Field, Replace Type Code with Enum |
| 3 | Message Chains | `LoanNotifier` 3, `LoanService` 13 dan 31 | Hide Delegate |
| 4 | Middle Man | `LoanDesk.java` 1-15 | Remove Middle Man |

---

## 1. Feature Envy

**Di mana**
`LoanService.calculateFine` (baris 26-31). Method ini hampir seluruhnya membaca data `Loan`: `loan.returnedOn`, `loan.dueOn`, `loan.book.category().finePerDay()`. Tidak ada satu pun field `LoanService` yang dipakai. Hal serupa di `borrow` baris 13, yang menghitung `dueOn` milik `Loan` dari luar.

**Mengapa**
Method lebih tertarik pada data kelas lain daripada kelas tempat ia berada. Aturan denda adalah pengetahuan tentang pinjaman, bukan tentang layanan. Kalau aturan denda berubah, kita menyunting `LoanService`, padahal data yang berubah milik `Loan`.

```java
int calculateFine(Loan loan) {
    if (loan.returnedOn == null || !loan.returnedOn.isAfter(loan.dueOn)) {
        return 0;
    }
    long lateDays = ChronoUnit.DAYS.between(loan.dueOn, loan.returnedOn);
    return (int) lateDays * loan.book.category().finePerDay();
}
```

**Bagaimana (Move Method)**
1. Salin `calculateFine` ke `Loan` dengan nama `fine()` dan hilangkan awalan `loan.` pada setiap akses.
2. Pindahkan juga perhitungan jatuh tempo: konstruktor `Loan` menghitung `dueOn = borrowedOn.plusDays(book.loanDays())`.
3. Ubah `LoanService.giveBack` menjadi `loan.giveBack(today)` lalu `loan.fine()`.
4. Hapus method lama dari `LoanService`.

---

## 2. Inappropriate Intimacy

**Di mana**
- `Loan.java` baris 4-10: semua field berakses paket dan bisa diubah (`String status = "ACTIVE"`).
- `LoanService.java` baris 13 (`loan.dueOn = ...`), baris 20 (`loan.returnedOn = today`), baris 21 (`loan.status = "RETURNED"`).
- `LoanRepository.java` baris 8 membaca `loan.id`; `LoanNotifier` baris 3-4 membaca `loan.member` dan `loan.book`.
- `Main.java` baris 22-23 membaca `first.status` dan `second.status`.

**Mengapa**
`LoanService` mengetahui dan mengubah isi internal `Loan` secara langsung. Dua kelas saling terkait erat sehingga kalau `Loan` mengganti nama `status` atau tipenya, semua kelas lain ikut rusak. Kondisi `"RETURNED"` juga bisa salah ketik. Tidak ada tempat yang menjaga agar `status` dan `returnedOn` selalu konsisten.

```java
loan.returnedOn = today;
loan.status = "RETURNED";
```

**Bagaimana (Encapsulate Field, Replace Type Code with Enum)**
1. Jadikan semua field `Loan` `private`.
2. Buat enum `LoanStatus` (`ACTIVE`, `RETURNED`) untuk menggantikan String.
3. Tambah method perilaku `giveBack(today)` yang mengubah `returnedOn` dan `status` bersama-sama.
4. Tambah getter yang memang dibutuhkan: `id()`, `status()`, `dueOn()`, `bookTitle()`, `memberName()`, `memberCity()`.
5. Ubah `LoanRepository`, `LoanNotifier`, dan `Main` agar memakai getter.

---

## 3. Message Chains

**Di mana**
- `LoanNotifier.java` baris 3: `loan.member.address().city()`, tiga langkah untuk sampai ke kota.
- `LoanService.java` baris 13: `book.category().loanDays()`.
- `LoanService.java` baris 31: `loan.book.category().finePerDay()`.

**Mengapa**
Pemanggil harus tahu struktur `Loan -> Member -> Address -> city` dan `Book -> Category -> loanDays`. Aturan dosen: maksimal dua titik. Kalau `Address` diganti (misalnya `city` pindah ke `Region`), semua rantai ini rusak. Ini melanggar Law of Demeter.

```java
loan.member.address().city()
book.category().loanDays()
loan.book.category().finePerDay()
```

**Bagaimana (Hide Delegate)**
1. Tambah `Member.city()` yang mengembalikan `address.city()`.
2. Tambah `Book.loanDays()` dan `Book.finePerDay()` yang meneruskan ke `category`.
3. Tambah `Loan.memberCity()`, `Loan.memberName()`, `Loan.bookTitle()` sebagai perantara.
4. Ganti rantai panjang di `LoanNotifier` menjadi `loan.memberCity()`.

Setelah ini tidak ada rantai yang lebih dari satu langkah dari objek yang dikenal.

---

## 4. Middle Man

**Di mana**
`LoanDesk.java` baris 1-15. Kelas ini hanya memiliki `save` dan `find` yang langsung meneruskan ke `LoanRepository` tanpa menambah logika.

**Mengapa**
Setiap panggilan ke `LoanDesk` hanya mengalihkan ke objek lain. Kelas semacam ini tidak punya tanggung jawab sendiri. Akibatnya ada satu lapisan tambahan yang harus ikut diubah bila antarmuka `LoanRepository` berubah, dan menambah satu langkah saat menelusuri kode.

```java
void save(Loan loan)  { repository.save(loan); }
Loan find(String id)  { return repository.find(id); }
```

**Bagaimana (Remove Middle Man)**
1. Ubah `LoanService` agar menerima `LoanRepository` langsung lewat konstruktor.
2. Ganti `desk.save(...)` dan `desk.find(...)` menjadi `repository.save(...)` dan `repository.find(...)`.
3. Hapus berkas `LoanDesk.java`.
4. Sesuaikan `Main`: `new LoanService(new LoanRepository())`.

---

## Hasil akhir

Struktur `sol/`: `Address`, `Book`, `Category`, `Loan`, `LoanNotifier`, `LoanRepository`, `LoanService`, `LoanStatus`, `Main`, `Member`. `LoanDesk` sudah hilang. Output awal dan akhir identik (`LN-1 ... denda Rp4000`, `LN-2 ... denda Rp0`, status `RETURNED`).

## Jebakan yang sering muncul

- Memindahkan `calculateFine` tetapi tetap meninggalkan akses `loan.book.category()` di dalamnya (rantai pindah tempat, tidak hilang).
- Menutup field menjadi `private` tetapi membuat setter untuk semuanya. Itu hanya kamuflase dari Inappropriate Intimacy.
- Menghapus `LoanDesk` tetapi lupa `Main` yang masih membuat `new LoanDesk(...)`.
- Menganggap Middle Man sama dengan Hide Delegate: Hide Delegate dipakai bila perantara memberi manfaat (menyembunyikan struktur), Remove Middle Man bila perantara tidak memberi apa-apa.
