# Kamus 22 code smell. Dipakai untuk kartu kilat, kamus, dan kuis tebak smell.
SMELLS = [
# ---------------- Bloaters
dict(nama="Long Method", kategori="Bloaters",
 ciri="Method terlalu panjang (lebih dari 10 baris menurut dosen) dan melakukan lebih dari satu pekerjaan.",
 teknik=["Extract Method", "Replace Temp with Query", "Replace Method with Method Object"],
 prinsip="SRP, KISS",
 pembeda="Yang panjang adalah satu METHOD. Kalau satu KELAS yang menumpuk tanggung jawab, itu Large Class.",
 snippet="""String book(String name, String email, ...) {
    if (name == null || name.isBlank()) return "GAGAL: nama kosong";
    if (!email.contains("@")) return "GAGAL: email tidak valid";
    for (Appointment a : repo.all()) { /* cek bentrok */ }
    int price;
    if (treatment.equals("CLEANING")) price = 150000;
    else if (treatment.equals("FILLING")) price = 300000;
    if (insured) price = price - price * 30 / 100;
    counter++;
    repo.save(new Appointment(...));
    outbox.add("Email ke " + email);
    return "OK: " + id;
}   // sekitar 38 baris"""),
dict(nama="Large Class", kategori="Bloaters",
 ciri="Satu kelas punya terlalu banyak field, method, dan tanggung jawab yang tidak berkaitan.",
 teknik=["Extract Class", "Extract Subclass", "Extract Interface"],
 prinsip="SRP",
 pembeda="Dilihat dari ISI kelas sekarang. Divergent Change dilihat dari SEJARAH perubahannya.",
 snippet="""class AppointmentService {
    private List<String> outbox;      // notifikasi
    private int counter;              // penomoran
    String book(...) { ... }          // validasi + harga
    String label(Appointment a) { }   // format alamat
    String report() { }               // rekap pendapatan
    void cancel(String id) { }
}"""),
dict(nama="Primitive Obsession", kategori="Bloaters",
 ciri="Konsep domain (email, telepon, status, uang) hanya diwakili tipe primitif atau String, dengan kode konstanta atau type code.",
 teknik=["Replace Data Value with Object", "Replace Type Code with Class/Enum", "Extract Class"],
 prinsip="Encapsulation, DRY",
 pembeda="Jika kumpulan primitif selalu muncul BERSAMA, itu Data Clumps. Jika satu konsep diwakili String, itu Primitive Obsession.",
 snippet="""String status = "BOOKED";
if (a.status.equals("DONE")) { ... }
if (!phone.matches("[0-9]{10,13}")) { ... }
String email;  String postalCode;"""),
dict(nama="Long Parameter List", kategori="Bloaters",
 ciri="Method punya terlalu banyak parameter (lebih dari 4 menurut dosen).",
 teknik=["Introduce Parameter Object", "Preserve Whole Object", "Replace Parameter with Method Call"],
 prinsip="KISS",
 pembeda="Fokus pada JUMLAH parameter. Data Clumps fokus pada kelompok data yang berulang di banyak tempat.",
 snippet="""String book(String name, String email, String phone,
            String street, String city, String postalCode,
            String doctorId, LocalDate date, LocalTime time,
            String treatment, boolean insured) { ... }"""),
dict(nama="Data Clumps", kategori="Bloaters",
 ciri="Sekelompok data (misal street, city, postalCode) selalu muncul bersama di banyak field atau parameter.",
 teknik=["Extract Class", "Introduce Parameter Object", "Preserve Whole Object"],
 prinsip="DRY, Cohesion",
 pembeda="Ujian cepat: hapus salah satu data. Jika sisanya jadi tidak bermakna, itu clump.",
 snippet="""class Patient { String street; String city; String postalCode; }
String label(Appointment a) {
    return a.patient.street + ", " + a.patient.city + " " + a.patient.postalCode;
}
void book(String street, String city, String postalCode) { }"""),
# ---------------- OO Abusers
dict(nama="Switch Statement", kategori="Object-Orientation Abusers",
 ciri="switch atau rantai if-else berdasarkan type code yang berulang di beberapa tempat.",
 teknik=["Replace Conditional with Polymorphism", "Replace Type Code with Subclasses", "Replace Type Code with State/Strategy"],
 prinsip="OCP",
 pembeda="Satu switch kecil yang stabil boleh. Switch yang SAMA muncul di banyak method = smell.",
 snippet="""switch (order.paymentMethod()) {
    case "CASH":    return "Tunai Rp" + due;
    case "CARD":    return "Kartu *" + ref + " Rp" + due;
    case "EWALLET": return "E-wallet " + ref + " Rp" + due;
}
// switch yang sama ada lagi di amountDue()"""),
dict(nama="Temporary Field", kategori="Object-Orientation Abusers",
 ciri="Field hanya bernilai pada situasi tertentu; di luar itu kosong atau berisi sisa nilai lama.",
 teknik=["Replace Temp Field with Local Variable", "Extract Class", "Introduce Null Object"],
 prinsip="Cohesion, KISS",
 pembeda="Berbeda dari field biasa: nilainya tidak selalu valid sepanjang hidup objek.",
 snippet="""private int lastChange;        // hanya terisi setelah pembayaran tunai
String pay(Order o) {
    ...
    lastChange = o.cashGiven() - due;
}
String receiptNote() { return lastChange > 0 ? "Kembalian Rp" + lastChange : ""; }"""),
dict(nama="Refused Bequest", kategori="Object-Orientation Abusers",
 ciri="Subclass menolak atau tidak memakai warisan dari superclass (membatalkan method, melempar exception).",
 teknik=["Extract Superclass", "Replace Inheritance with Delegation", "Push Down Method"],
 prinsip="LSP",
 pembeda="Tanda khas: UnsupportedOperationException atau method kosong di subclass, dan instanceof di pemanggil.",
 snippet="""class Snack extends Drink {
    @Override
    String brew() {
        throw new UnsupportedOperationException("Camilan tidak diseduh.");
    }
}"""),
dict(nama="Alternative Classes with Different Interfaces", kategori="Object-Orientation Abusers",
 ciri="Dua kelas melakukan hal yang sama tetapi method-nya bernama atau berparameter berbeda.",
 teknik=["Rename Method", "Move Method", "Extract Superclass", "Extract Interface"],
 prinsip="DRY, DIP",
 pembeda="Isinya mirip tetapi tidak bisa dipakai bergantian karena kontraknya beda.",
 snippet="""class ConsoleReceipt { String printReceipt(Order order) { ... } }
class EmailReceipt   { String mailReceipt(String address, Order order) { ... } }"""),
# ---------------- Change Preventers
dict(nama="Divergent Change", kategori="Change Preventers",
 ciri="Satu kelas harus diubah karena banyak alasan berbeda (diskon, pajak, format, log).",
 teknik=["Extract Class", "Extract Superclass/Subclass"],
 prinsip="SRP",
 pembeda="1 kelas, banyak alasan berubah. Kebalikannya Shotgun Surgery.",
 snippet="""String checkout(Order order) {
    int discount = ...;        // kebijakan diskon
    int tax = subtotal * 11 / 100;   // pajak
    int shipping = ...;        // ongkir
    lines.add("INVOICE #" + id);     // format invoice
    auditLog.add("order " + id);     // audit
}"""),
dict(nama="Shotgun Surgery", kategori="Change Preventers",
 ciri="Satu perubahan kecil memaksa banyak suntingan kecil di banyak kelas.",
 teknik=["Move Method", "Move Field", "Inline Class", "Extract Class (kumpulkan di satu tempat)"],
 prinsip="DRY, Cohesion",
 pembeda="1 perubahan, banyak kelas disunting. Kebalikan Divergent Change.",
 snippet="""// OrderManager
int tax = subtotal * 11 / 100;
// CartPreview
int tax = subtotal * 11 / 100;
// SalesReport
collected += order.subtotal() * 11 / 100;"""),
dict(nama="Parallel Inheritance Hierarchies", kategori="Change Preventers",
 ciri="Setiap membuat subclass di satu hierarki, harus membuat subclass pasangan di hierarki lain.",
 teknik=["Move Method", "Move Field", "Merge hierarki (satu merujuk yang lain)"],
 prinsip="DRY, Cohesion",
 pembeda="Cirinya: nama subclass berpasangan (PhysicalBook dan PhysicalDelivery).",
 snippet="""abstract class Product { abstract Delivery createDelivery(); }
class PhysicalBook extends Product { Delivery createDelivery() { return new PhysicalDelivery(this); } }
class EBook extends Product { Delivery createDelivery() { return new DigitalDelivery(this); } }
abstract class Delivery { ... }   // PhysicalDelivery dan DigitalDelivery"""),
# ---------------- Dispensables
dict(nama="Comments", kategori="Dispensables",
 ciri="Komentar yang menjelaskan APA yang dilakukan kode; biasanya menutupi nama atau struktur yang buruk.",
 teknik=["Rename Method", "Extract Method", "Introduce Assertion"],
 prinsip="Self-documenting code",
 pembeda="Komentar tentang MENGAPA (keputusan bisnis) tetap boleh.",
 snippet="""// true kalau stok kurang dari 5
boolean f(Item i) { return i.getQty() < 5; }
// menghitung total nilai semua barang di gudang
int tv() { ... }"""),
dict(nama="Duplicate Code", kategori="Dispensables",
 ciri="Potongan kode yang sama atau sangat mirip muncul di lebih dari satu tempat.",
 teknik=["Extract Method", "Pull Up Method", "Extract Class", "Form Template Method"],
 prinsip="DRY",
 pembeda="Berbeda dari Shotgun Surgery: duplikat soal kode yang sama, shotgun soal satu aturan yang tersebar.",
 snippet="""for (Item i : items) { t += i.getPrice() * i.getQty(); }   // StockService
for (Item i : items) { t += i.getPrice() * i.getQty(); }   // ReportGenerator"""),
dict(nama="Data Class", kategori="Dispensables",
 ciri="Kelas yang hanya berisi field dan getter/setter; perilakunya ada di kelas lain.",
 teknik=["Move Method", "Encapsulate Field", "Remove Setting Method", "Encapsulate Collection"],
 prinsip="Encapsulation, Cohesion",
 pembeda="Record murni boleh. Masalah muncul bila logikanya bocor ke kelas lain.",
 snippet="""class Item {
    private String name; private int price; private int qty;
    String getName() { return name; }   void setName(String n) { name = n; }
    int getPrice() { return price; }    void setPrice(int p) { price = p; }
    int getQty() { return qty; }        void setQty(int q) { qty = q; }
}"""),
dict(nama="Dead Code", kategori="Dispensables",
 ciri="Variabel, parameter, method, atau kelas yang tidak pernah dipakai.",
 teknik=["Remove Dead Code", "Remove Parameter", "Inline Class"],
 prinsip="KISS, YAGNI",
 pembeda="Berbeda dari Speculative Generality: dead code pernah atau mungkin dipakai, speculative dibuat untuk masa depan.",
 snippet="""private String lastRun;                 // tidak pernah dibaca
String legacyReport(List<Item> items) { return "LAPORAN LAMA " + items.size(); }
void restock(Item item, int amount, String note) { item.setQty(item.getQty() + amount); }"""),
dict(nama="Lazy Class", kategori="Dispensables",
 ciri="Kelas yang terlalu kecil sehingga biaya keberadaannya lebih besar daripada manfaatnya.",
 teknik=["Inline Class", "Collapse Hierarchy"],
 prinsip="KISS, YAGNI",
 pembeda="Kelas kecil yang MASIH punya tanggung jawab jelas bukan lazy.",
 snippet="""public class RupiahFormatter {
    String format(int amount) { return "Rp" + amount; }
}"""),
dict(nama="Speculative Generality", kategori="Dispensables",
 ciri="Abstraksi, hook, atau parameter dibuat untuk kebutuhan masa depan yang belum ada.",
 teknik=["Collapse Hierarchy", "Inline Class", "Remove Parameter", "Rename Method"],
 prinsip="YAGNI",
 pembeda="Ada kata 'nanti' atau 'untuk jaga-jaga' di komentar, hierarki dengan satu turunan, parameter tidak dipakai.",
 snippet="""public abstract class Exporter {
    // hook untuk kebutuhan format lain nanti
    protected void beforeExport() { }
    abstract String export(List<Item> items, String currency);   // currency tidak dipakai
}
class TextExporter extends Exporter { ... }   // satu-satunya turunan"""),
# ---------------- Couplers
dict(nama="Feature Envy", kategori="Couplers",
 ciri="Method lebih banyak memakai data kelas lain daripada kelasnya sendiri.",
 teknik=["Move Method", "Extract Method lalu Move Method"],
 prinsip="Cohesion",
 pembeda="Cirinya banyak pemanggilan getter objek lain di satu method.",
 snippet="""int calculateFine(Loan loan) {
    if (loan.returnedOn == null || !loan.returnedOn.isAfter(loan.dueOn)) return 0;
    long lateDays = ChronoUnit.DAYS.between(loan.dueOn, loan.returnedOn);
    return (int) lateDays * loan.book.category().finePerDay();
}   // ada di LoanService"""),
dict(nama="Inappropriate Intimacy", kategori="Couplers",
 ciri="Dua kelas terlalu saling mengetahui dan mengubah isi internal satu sama lain (field terbuka).",
 teknik=["Move Method", "Move Field", "Encapsulate Field", "Hide Delegate", "Replace Inheritance with Delegation"],
 prinsip="Encapsulation, Low Coupling",
 pembeda="Fokus pada AKSES langsung ke field/internal. Feature Envy fokus pada lokasi method.",
 snippet="""loan.returnedOn = today;
loan.status = "RETURNED";
loan.dueOn = today.plusDays(book.category().loanDays());"""),
dict(nama="Message Chains", kategori="Couplers",
 ciri="Rantai pemanggilan a.b().c().d() sehingga klien tergantung pada struktur objek.",
 teknik=["Hide Delegate", "Extract Method lalu Move Method"],
 prinsip="Law of Demeter",
 pembeda="Batas dosen: maksimal 2 rantai. Hide Delegate adalah obat; kalau perantara berlebihan jadi Middle Man.",
 snippet="""return "Pengingat ke " + loan.member.name() + " ("
        + loan.member.address().city() + "): " + loan.book.title();"""),
dict(nama="Middle Man", kategori="Couplers",
 ciri="Kelas yang hampir seluruh method-nya hanya mendelegasikan ke kelas lain.",
 teknik=["Remove Middle Man", "Inline Method", "Replace Delegation with Inheritance"],
 prinsip="KISS",
 pembeda="Kebalikan Hide Delegate yang berlebihan.",
 snippet="""class LoanDesk {
    private final LoanRepository repository;
    void save(Loan loan)  { repository.save(loan); }
    Loan find(String id)  { return repository.find(id); }
}"""),
]
