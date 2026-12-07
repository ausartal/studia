# K1 - Kunci: Janji Temu Klinik Gigi (Bloaters)

> Kerjakan `soal.md` dulu. Buka berkas ini hanya untuk mencocokkan jawaban.

## Peta cepat

| # | Smell | Lokasi utama (orig) | Teknik perbaikan |
|---|---|---|---|
| 1 | Large Class | `AppointmentService.java` 6-99 | Extract Class |
| 2 | Long Method | `AppointmentService.book` 15-52 (38 baris) | Extract Method, Replace Type Code with Enum |
| 3 | Primitive Obsession | `Patient.java` 2-7, `Appointment.java` 10-11 | Replace Data Value with Object, Replace Type Code with Enum |
| 4 | Long Parameter List | `AppointmentService.book` 15-17 (11 parameter) | Introduce Parameter Object |
| 5 | Data Clumps | `street, city, postalCode` di 5 tempat | Extract Class (`Address`) |

---

## 1. Large Class

**Di mana**
`AppointmentService.java`, seluruh kelas (baris 6-99, kelas paling besar di paket ini). Satu kelas memegang validasi (18-26), cek bentrok jadwal (27-32), penentuan harga (33-45), pembuatan id (46-47), antrian email (50 dan 65), perubahan status (54-67), format label alamat (69-71), dan laporan (73-90).

**Mengapa**
Kelas ini punya lebih dari satu alasan untuk berubah. Kalau aturan email berubah, kalau harga tindakan naik, kalau format laporan diganti, semuanya menyentuh berkas yang sama. Ini melanggar SRP dan membuat kelas sulit dites. Tanda lainnya: ada field `outbox` dan `counter` yang tidak berhubungan dengan jalur utama, dan method `label` serta `report` sebenarnya mengurus data milik kelas lain.

```java
private final List<String> outbox = new ArrayList<>();   // urusan notifikasi
private int counter = 0;                                  // urusan penomoran
String label(Appointment a) { ... }                       // urusan tampilan alamat
String report() { ... }                                   // urusan laporan
```

**Bagaimana (Extract Class)**
1. Pindahkan validasi ke `BookingValidator` (method `check` mengembalikan `Optional<String>` pesan galat).
2. Pindahkan antrian email ke `NotificationOutbox` (`emailTo`, `messages`).
3. Pindahkan rekap ke `AppointmentReport.summary(...)`.
4. Pindahkan pengetahuan harga ke enum `Treatment`.
5. Pindahkan `label` ke `Patient.label()` karena datanya milik pasien.
6. `AppointmentService` tinggal mengatur alur: validasi, buat janji temu, simpan, kirim email.

Berkas yang berubah: `AppointmentService`, plus berkas baru `BookingValidator`, `NotificationOutbox`, `AppointmentReport`, `Treatment`.

---

## 2. Long Method

**Di mana**
`AppointmentService.book`, baris 15-52 (sekitar 38 baris, batas dosen 10 baris). Di dalamnya ada empat pekerjaan berbeda: validasi (18-26), cek bentrok (27-32), hitung harga (33-45), buat dan simpan data (46-51).

**Mengapa**
Method sepanjang itu butuh komentar mental untuk dipahami ("bagian ini validasi, bagian ini harga"). Ada rantai `if-else if` untuk tindakan (34-42) dan banyak `return` di tengah jalan sehingga alur sulit diikuti. Menambah tindakan baru berarti mengedit method yang sama.

```java
if (treatment.equals("CLEANING")) {
    price = 150000;
} else if (treatment.equals("FILLING")) {
    price = 300000;
} else if (treatment.equals("EXTRACTION")) {
    price = 400000;
}
```

**Bagaimana (Extract Method lalu Replace Type Code with Enum)**
1. Ambil blok validasi dan jadikan `BookingValidator.check`.
2. Ambil blok bentrok jadwal menjadi `isDoctorBusy`, sekaligus ganti perulangan manual dengan `anyMatch`.
3. Ganti rantai `if` harga dengan enum `Treatment` yang menyimpan `basePrice` dan method `priceFor(insured)`.
4. `book` sekarang hanya: cek validasi, buat `Appointment`, simpan, kirim email, kembalikan teks hasil (di bawah 10 baris).

Setelah ini tindakan baru cukup menambah satu konstanta enum, tanpa mengubah `book`.

---

## 3. Primitive Obsession

**Di mana**
`Patient.java` baris 2-7 (`email`, `phone`, `postalCode` bertipe `String`), `Appointment.java` baris 10-11 (`treatment` dan `status` bertipe `String`), serta `AppointmentService` baris 56, 63, 79-84 yang membandingkan status dengan teks `"BOOKED"`, `"DONE"`, `"CANCELLED"`.

**Mengapa**
Email, telepon, dan status punya aturan sendiri, tetapi hanya diwakili `String`. Aturan validasinya terserak di `book` (baris 21 dan 24), dan teks status bisa salah ketik tanpa ketahuan compiler (`"CANCELED"` misalnya). Konsep domain tidak punya rumah.

```java
if (!email.contains("@") || !email.contains(".")) { ... }
if (!phone.matches("[0-9]{10,13}")) { ... }
if (a.status.equals("BOOKED")) { ... }
```

**Bagaimana (Replace Data Value with Object, Replace Type Code with Enum)**
1. Buat record `Email` dengan `isValid()`, dan `PhoneNumber` dengan `isValid()`.
2. Buat enum `AppointmentStatus` (`BOOKED`, `DONE`, `CANCELLED`) dan pakai di `Appointment`.
3. Buat record `TimeSlot(date, time)` untuk pasangan tanggal dan jam.
4. Pindahkan aturan validasi ke objek-objek itu, `BookingValidator` cukup memanggil `isValid()`.

---

## 4. Long Parameter List

**Di mana**
`AppointmentService.book`, baris 15-17: sebelas parameter (`name, email, phone, street, city, postalCode, doctorId, date, time, treatment, insured`). Konstruktor `Appointment` (baris 15-16) memakai sembilan parameter, konstruktor `Patient` enam.

**Mengapa**
Batas dosen adalah 4 parameter. Dengan sebelas parameter, urutan mudah tertukar (tiga `String` berturut-turut: `street, city, postalCode`), pemanggil di `Main` sulit dibaca, dan menambah satu data baru memaksa semua pemanggil diubah.

**Bagaimana (Introduce Parameter Object)**
1. Buat `BookingRequest(patient, doctorId, slot, treatment, insured)`: lima komponen.
2. Kelompokkan data diri menjadi `Patient(name, email, phone, address)`.
3. Ubah tanda tangan menjadi `String book(BookingRequest request)`.
4. Ubah pemanggil di `Main` agar membangun `BookingRequest` dulu.
5. Tambahkan factory `Appointment.create(id, request)` supaya konstruktor panjang tidak dipanggil dari luar.

---

## 5. Data Clumps

**Di mana**
Tiga data `street`, `city`, `postalCode` selalu muncul bersama di: `Patient.java` 5-7, konstruktor `Patient` 9-10, parameter `book` 15-16, pemanggilan `new Patient(...)` baris 48, dan `label` baris 70. Sebagian juga gugus `name, email, phone`.

**Mengapa**
Kalau salah satu dihapus, tiga data lainnya kehilangan makna. Itu tandanya mereka satu konsep (alamat) yang belum diberi nama. Setiap tempat yang memakainya mengulang tiga field yang sama, sehingga menambah `province` berarti mengubah banyak tempat.

**Bagaimana (Extract Class)**
1. Buat record `Address(street, city, postalCode)` dengan method `format()` yang menghasilkan teks seperti `Jl. Melati 5, Surabaya 60111`.
2. Ganti tiga field di `Patient` dengan satu field `address`.
3. Hapus tiga parameter dari `book` (otomatis ikut hilang karena memakai `BookingRequest`).
4. `Patient.label()` memakai `address.format()`.

---

## Hasil akhir

Struktur `sol/` : `Address`, `Appointment`, `AppointmentReport`, `AppointmentRepository`, `AppointmentService`, `AppointmentStatus`, `BookingRequest`, `BookingValidator`, `Email`, `Main`, `NotificationOutbox`, `Patient`, `PhoneNumber`, `TimeSlot`, `Treatment`.

Output kode awal dan akhir identik (dibandingkan dengan `fc`). Diagram kelas ada di `diagram.mmd`.

## Jebakan yang sering muncul

- Memperbaiki `book` tetapi lupa memindahkan `label`; nilai `Data Clumps` tidak hilang sepenuhnya.
- Mengganti `String status` dengan enum tetapi masih memakai `equals("BOOKED")` di `report`.
- Mengubah format pesan email sehingga output berbeda. Jalankan `fc` setiap selesai satu langkah.
- Menaruh validasi di konstruktor `Email` yang melempar exception: urutan pesan galat di output awal jadi berubah (nama, email, telepon, baru bentrok).
