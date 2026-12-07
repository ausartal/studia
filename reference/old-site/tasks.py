# Metadata soal ngoding (C) dan refactoring (R). Kode dan output dibaca dari folder kode/ dan refactor/.
CODING = [
dict(id="C1", judul="Diskon keranjang", topik="Polimorfisme, OCP, tanpa switch", waktu=20,
 soal="""Toko ingin menghitung total keranjang dengan berbagai aturan diskon. Aturan baru akan sering ditambah, jadi **tidak boleh** ada `if`/`switch` berdasarkan jenis diskon di `Cart`.

Buat:
1. interface `Discount` dengan method `int apply(int amount)`;
2. `NoDiscount` (tanpa potongan), `PercentDiscount(int percent)`, dan `FlatDiscount(int off, int minimum)` yang memotong `off` hanya bila total sudah mencapai `minimum`;
3. `Cart` dengan `add(String name, int price)` dan `int total(Discount discount)`.

Gunakan `Main` di bawah tanpa diubah.""",
 hint="Cart cukup menjumlahkan harga lalu menyerahkan hasilnya ke discount.apply(...).",
 smells="Hasil akhir memenuhi OCP: jenis diskon baru = kelas baru, tanpa mengubah Cart."),
dict(id="C2", judul="Bentuk geometri", topik="Kelas abstrak, override, pengurutan", waktu=20,
 soal="""Buat hierarki bentuk geometri dengan kelas abstrak `Shape`.

Persyaratan:
- `Shape` menyimpan `name`, punya method abstrak `double area()`, dan method `String describe()` yang mengembalikan `nama luas X.XX` (dua angka desimal, gunakan `String.format("%.2f", ...)`);
- subclass `Rectangle(name, width, height)`, `Circle(name, radius)`, `Triangle(name, base, height)`;
- `Main` mengurutkan daftar bentuk berdasarkan luas dari terkecil.

Gunakan `Main` di bawah tanpa diubah.""",
 hint="Luas lingkaran Math.PI * r * r; segitiga alas * tinggi / 2.",
 smells="Polimorfisme menghilangkan if per jenis bentuk."),
dict(id="C3", judul="Rekening bank dengan kontrak", topik="Design by Contract, enkapsulasi", waktu=20,
 soal="""Buat kelas `BankAccount` dengan kontrak berikut:
- Konstruktor `BankAccount(String owner, int openingBalance)`: precondition saldo awal tidak negatif, jika dilanggar lempar `IllegalArgumentException("saldo awal tidak boleh negatif")`.
- `deposit(int amount)`: precondition `amount > 0` (`IllegalArgumentException("jumlah setoran harus positif")`).
- `withdraw(int amount)`: precondition `amount > 0` (`IllegalArgumentException("jumlah penarikan harus positif")`) dan `amount <= balance` (`IllegalStateException("saldo tidak cukup")`).
- Invariant: saldo tidak pernah negatif. Field harus `private`; saldo hanya bisa diubah lewat `deposit` dan `withdraw`.

Gunakan `Main` di bawah tanpa diubah.""",
 hint="Cek precondition di baris pertama method, sebelum mengubah state.",
 smells="Field private + validasi di method = enkapsulasi dan invariant terjaga."),
dict(id="C4", judul="Tarif parkir", topik="Enum dengan perilaku (Replace Type Code with Enum)", waktu=20,
 soal="""Hitung tarif parkir berdasarkan jenis kendaraan. **Tanpa** `if`/`switch` berdasarkan jenis kendaraan.

| Jenis | Jam pertama | Tiap jam berikutnya | Batas harian |
|---|---|---|---|
| MOTOR | 2000 | 1000 | 8000 |
| CAR | 5000 | 3000 | 25000 |

Buat enum `VehicleType` yang menyimpan tarif dan method `int feeFor(int hours)`, serta kelas `ParkingFee` dengan method statis `calculate(VehicleType type, int hours)` yang melempar `IllegalArgumentException("durasi minimal 1 jam")` bila `hours < 1`. Biaya tidak boleh melebihi batas harian.

Gunakan `Main` di bawah tanpa diubah.""",
 hint="fee = jamPertama + (jam - 1) * jamBerikutnya, lalu Math.min dengan batas harian.",
 smells="Data tarif ikut berada di enum, jadi jenis kendaraan baru cukup satu konstanta baru."),
dict(id="C5", judul="Pegawai dan atasannya", topik="Law of Demeter, Hide Delegate", waktu=15,
 soal="""Seorang `Employee` berada di sebuah `Department`; setiap `Department` dipimpin satu `Manager`.

Buat ketiga kelas agar `Main` bisa menampilkan nama atasan **tanpa rantai panjang** (`employee.department().manager().name()` dilarang). Tambahkan method perantara di `Employee`: `managerName()`, `departmentName()`, dan `describe()` yang menghasilkan `Rina (Penjualan) dipimpin Budi`.

Gunakan `Main` di bawah tanpa diubah.""",
 hint="Department menyediakan managerName(); Employee meneruskannya (Hide Delegate).",
 smells="Pemanggil tidak perlu tahu struktur Department dan Manager."),
dict(id="C6", judul="Status pesanan", topik="Enum, aturan transisi, state sederhana", waktu=25,
 soal="""Pesanan memiliki status `NEW`, `PAID`, `SHIPPED`, `DONE`, `CANCELLED`. Transisi yang diizinkan:

| Dari | Boleh ke |
|---|---|
| NEW | PAID, CANCELLED |
| PAID | SHIPPED, CANCELLED |
| SHIPPED | DONE |
| DONE, CANCELLED | (tidak ada) |

Buat enum `OrderStatus` dengan `canMoveTo(OrderStatus next)` dan kelas `Order` dengan `moveTo(OrderStatus next)` yang melempar `IllegalStateException` berisi pesan `ASAL tidak bisa menjadi TUJUAN` bila transisi tidak diizinkan.

Gunakan `Main` di bawah tanpa diubah.""",
 hint="Gunakan EnumSet untuk daftar status berikutnya.",
 smells="Aturan transisi terkumpul di enum, bukan tersebar di if-else pada Order."),
dict(id="C7", judul="Printer dan scanner", topik="Interface Segregation Principle", waktu=20,
 soal="""Kantor punya printer biasa (hanya mencetak) dan perangkat multifungsi (mencetak dan memindai). Rancang antarmuka agar printer biasa **tidak dipaksa** punya method `scan`.

Buat interface `Printer` (`String print(String document)`), interface `Scanner` (`String scan(String document)`), kelas `SimplePrinter(String model)`, `MultiFunctionDevice(String model)`, dan `Office` dengan `printReport(Printer, String)` serta `digitize(Scanner, String)` yang mencetak hasilnya ke layar.

Gunakan `Main` di bawah tanpa diubah.""",
 hint="MultiFunctionDevice implements Printer, Scanner (dua interface kecil).",
 smells="Antarmuka kecil dan spesifik = ISP terpenuhi."),
dict(id="C8", judul="Penyiar peringatan", topik="Interface dan polimorfisme pada daftar objek", waktu=20,
 soal="""Layanan peringatan harus mengirim pesan ke semua saluran: email, SMS, dan push notification. Saluran baru akan ditambah nanti, sehingga `AlertService` tidak boleh tahu jenis saluran.

Buat interface `Notifier` dengan `String notify(String message)`, kelas `EmailNotifier(address)`, `SmsNotifier(number)`, `PushNotifier(deviceId)`, dan `AlertService(List<Notifier>)` dengan `broadcast(String)` (mencetak hasil tiap saluran) serta `sentCount()`.

Format keluaran: `Email ke <alamat>: <pesan>`, `SMS ke <nomor>: <pesan>`, `Push ke <id>: <pesan>`.

Gunakan `Main` di bawah tanpa diubah.""",
 hint="broadcast cukup melakukan loop dan memanggil notifier.notify(message).",
 smells="DIP/OCP: AlertService bergantung pada abstraksi Notifier."),
]

REFACTOR = [
dict(id="R1", judul="Laporan nilai mahasiswa", waktu=40,
 smells=["Long Method", "Data Clumps (array paralel)", "Primitive Obsession (grade String)", "Duplicate Code (rumus nilai)"],
 petunjuk="Mulai dari Introduce Parameter Object (Student), lalu Replace Type Code with Enum (Grade), lalu Extract Method untuk baris laporan dan rata-rata.",
 kunci="""**Peta smell**
- `print` 25 baris: Long Method.
- Empat array paralel `names/midterm/finals/tasks` selalu bersama: Data Clumps (juga Long Parameter List bila ditambah satu lagi).
- `grade` berupa `String` dan dibandingkan dengan `equals("D")`: Primitive Obsession.
- Rumus `(midterm*30 + finals*40 + tasks*30)/100` ditulis dua kali: Duplicate Code.

**Langkah**
1. Buat `record Student(name, midterm, finalExam, tasks)` dengan method `score()` (rumus satu kali, bobot jadi konstanta).
2. Buat enum `Grade` dengan `of(int score)` dan `passed()`.
3. Ubah `print` menerima `List<Student>`; ekstrak `line(student)` dan `average(students)`.
4. Ubah `Main` agar membuat daftar `Student`.
5. Bandingkan output (`fc before.txt after.txt`)."""),
dict(id="R2", judul="Ongkos kirim", waktu=30,
 smells=["Switch Statement (tiga method dengan switch yang sama)", "Primitive Obsession (kode layanan String)"],
 petunjuk="Replace Type Code with Enum, tempatkan data per layanan di konstanta enum. Pertahankan pesan galat untuk kode tidak dikenal.",
 kunci="""**Peta smell**
- `cost`, `eta`, `label` memiliki `switch` yang sama pada `type`: Switch Statement. Layanan baru berarti mengedit tiga tempat.
- `type` berupa `String` sehingga salah ketik baru ketahuan saat jalan: Primitive Obsession.

**Langkah**
1. Buat enum `ShippingService` dengan konstanta `REGULAR`, `EXPRESS`, `SAMEDAY` yang membawa `label`, `base`, `perKg`, `eta`.
2. Tambah method `cost(int weightKg)`, `label()`, `eta()`.
3. Tambah `static fromCode(String)` yang melempar `IllegalArgumentException("Layanan tidak dikenal.")` untuk kode asing, agar pesan tetap sama.
4. Hapus kelas `Shipping`; sesuaikan `Main`.
5. Bandingkan output."""),
dict(id="R3", judul="Pajak dan biaya layanan", waktu=30,
 smells=["Shotgun Surgery", "Duplicate Code", "Magic Number"],
 petunjuk="Cari angka 10 dan 5 di semua kelas. Kumpulkan di satu kelas kebijakan.",
 kunci="""**Peta smell**
- Aturan pajak 10 persen dan layanan 5 persen tersebar di `Invoice`, `Receipt`, dan `Report`. Mengubah tarif berarti mengedit tiga kelas: Shotgun Surgery.
- Rumus `price + price*10/100 + price*5/100` diulang: Duplicate Code.
- Angka 10 dan 5 tanpa nama: Magic Number.

**Langkah**
1. Buat `ChargePolicy` dengan konstanta `TAX_PERCENT = 10`, `SERVICE_PERCENT = 5`, method `tax`, `service`, `withCharges`.
2. Ubah `Invoice`, `Receipt`, `Report` menerima `ChargePolicy` lewat konstruktor dan memakainya.
3. Ubah `Main` membuat satu `ChargePolicy` yang dibagikan.
4. Bandingkan output. Pastikan urutan operasi (`amount * persen / 100`) tidak berubah agar pembulatan sama."""),
dict(id="R4", judul="Tagihan hotel", waktu=40,
 smells=["Feature Envy", "Message Chains", "Inappropriate Intimacy (field Booking terbuka)", "Middle Man (FrontDesk)"],
 petunjuk="Cari method yang paling banyak memakai data kelas lain. Satu per satu: Move Method, Hide Delegate, Encapsulate Field, Remove Middle Man.",
 kunci="""**Peta smell**
- `BillingService.roomCharge` dan `invoiceLine` memakai data `Booking` (nights, room, guest) hampir seluruhnya: Feature Envy.
- `booking.room.type().ratePerNight()` dan `booking.room.type().name()`: Message Chains.
- Field `Booking` tidak private dan dibaca langsung dari luar: Inappropriate Intimacy.
- `FrontDesk` hanya meneruskan ke `BillingService`: Middle Man.

**Langkah**
1. Tambah `Room.rate()` dan `Room.typeName()` (Hide Delegate).
2. Pindahkan `roomCharge` menjadi `Booking.charge()` dan `invoiceLine` menjadi `Booking.invoiceLine()` (Move Method).
3. Jadikan field `Booking` `private final` (Encapsulate Field).
4. Ubah `BillingService.total` memakai `booking.charge()`.
5. Hapus `FrontDesk`; `Main` memanggil `Booking` dan `BillingService` langsung (Remove Middle Man).
6. Bandingkan output."""),
dict(id="R5", judul="Burung dan kebun binatang", waktu=35,
 smells=["Refused Bequest (Penguin.fly)", "Switch/instanceof di Zoo.showTime", "Temporary Field (running)"],
 petunjuk="Pisahkan kemampuan terbang ke kelas sendiri. Biarkan tiap burung menentukan tampilannya sendiri. Variabel sementara menjadi lokal.",
 kunci="""**Peta smell**
- `Penguin extends Bird` tetapi `fly()` melempar `UnsupportedOperationException`: Refused Bequest (melanggar LSP).
- `Zoo.showTime` memakai `instanceof Penguin` dan cast: bau akibat desain di atas, juga mirip Switch Statement.
- Field `running` di `Zoo` hanya bermakna saat `dailyReport` berjalan: Temporary Field.

**Langkah**
1. `Bird` menjadi abstrak dengan `show()` abstrak; `fly()` dipindah ke `FlyingBird extends Bird`.
2. `Sparrow extends FlyingBird`; `Penguin extends Bird` dengan `swim()`.
3. `show()` di `FlyingBird` memanggil `fly()`, di `Penguin` memanggil `swim()`.
4. `Zoo.showTime` cukup memanggil `bird.show()`.
5. Ganti field `running` menjadi variabel lokal `total` di `dailyReport` dan hapus `addPortion`.
6. Bandingkan output."""),
dict(id="R6", judul="Peminjaman alat laboratorium", waktu=40,
 smells=["Comments", "Duplicate Code (ambang stok < 3)", "Data Class (Equipment)", "Dead Code", "Lazy Class (Formatter)", "Speculative Generality (Reporter)"],
 petunjuk="Dua smell paling cepat: hapus yang tidak dipakai (dead code), lalu gabungkan yang tidak perlu (lazy class, hierarki spekulatif).",
 kunci="""**Peta smell**
- Komentar `// meminjam alat`, `// cek apakah stok cukup`, `// alat yang stoknya kurang dari 3`: Comments (nama sudah cukup jelas bila diperbaiki).
- Ambang `< 3` ditulis di `LabService.low()` dan `TextReporter.render`: Duplicate Code.
- `Equipment` hanya getter/setter: Data Class.
- `lastUser`, `oldReport()`, parameter `reason`, parameter `color`, `Reporter.init()`: Dead Code.
- `Formatter.wrap` hanya `"[" + text + "]"`: Lazy Class.
- `Reporter` abstrak dengan satu turunan dan hook kosong: Speculative Generality.

**Langkah**
1. Hapus `lastUser`, `oldReport`, parameter `reason`, parameter `color`, hook `init`.
2. Tambah `Equipment.isLow()` dan `Equipment.borrow(int)`; hapus setter.
3. `Lab.lowStock()` dan laporan memakai `isLow()`.
4. Inline `Formatter.wrap` ke `LabReport`; hapus `Formatter`.
5. Gabungkan `Reporter` + `TextReporter` menjadi `LabReport`.
6. Hapus komentar yang kini tidak perlu.
7. Bandingkan output."""),
]
