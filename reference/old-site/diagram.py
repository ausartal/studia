# Soal class diagram. Format: dict(id, judul, jenis, soal, mmd, catatan)
DIAGRAM = [
dict(id="D1", judul="Diskon keranjang (dari kode)", jenis="dari kode",
 soal="""Buat class diagram dari kode berikut (sertakan atribut, method, dan relasi).

```java
public interface Discount { int apply(int amount); }
public class NoDiscount implements Discount { ... }
public class PercentDiscount implements Discount {
    private final int percent;
    PercentDiscount(int percent) { ... }
    public int apply(int amount) { ... }
}
public class FlatDiscount implements Discount {
    private final int off;
    private final int minimum;
    public int apply(int amount) { ... }
}
public class Cart {
    private final List<Integer> prices;
    void add(String name, int price) { ... }
    int total(Discount discount) { ... }
}
```""",
 mmd="""classDiagram
    class Discount {
        <<interface>>
        +apply(int) int
    }
    class NoDiscount {
        +apply(int) int
    }
    class PercentDiscount {
        -int percent
        +apply(int) int
    }
    class FlatDiscount {
        -int off
        -int minimum
        +apply(int) int
    }
    class Cart {
        -List~Integer~ prices
        +add(String, int) void
        +total(Discount) int
    }
    Discount <|.. NoDiscount
    Discount <|.. PercentDiscount
    Discount <|.. FlatDiscount
    Cart ..> Discount : memakai""",
 catatan="Cart tidak menyimpan Discount sebagai field; Discount hanya parameter method, jadi relasinya dependency (..>), bukan asosiasi."),
dict(id="D2", judul="Bentuk geometri (dari kode)", jenis="dari kode",
 soal="""Buat class diagram dari kode berikut.

```java
public abstract class Shape {
    private final String name;
    String name() { ... }
    abstract double area();
    String describe() { ... }
}
public class Rectangle extends Shape { private final double width, height; double area() {...} }
public class Circle extends Shape { private final double radius; double area() {...} }
public class Triangle extends Shape { private final double base, height; double area() {...} }
```""",
 mmd="""classDiagram
    class Shape {
        <<abstract>>
        -String name
        +name() String
        +area()* double
        +describe() String
    }
    class Rectangle {
        -double width
        -double height
        +area() double
    }
    class Circle {
        -double radius
        +area() double
    }
    class Triangle {
        -double base
        -double height
        +area() double
    }
    Shape <|-- Rectangle
    Shape <|-- Circle
    Shape <|-- Triangle""",
 catatan="Kelas abstrak diberi <<abstract>>, method abstrak diberi tanda * di akhir. Ketiga subclass meng-override area()."),
dict(id="D3", judul="Perpustakaan (dari deskripsi)", jenis="dari deskripsi",
 soal="""Buat class diagram dari deskripsi berikut.

Perpustakaan punya banyak Member. Seorang Member bisa meminjam banyak Book lewat objek Loan. Satu Loan menghubungkan tepat satu Member dengan tepat satu Book, menyimpan tanggal pinjam dan status (ACTIVE atau RETURNED, berupa enum). Setiap Book termasuk dalam satu Category; Category menentukan lama pinjam dan denda per hari.""",
 mmd="""classDiagram
    class Member {
        -String id
        -String name
    }
    class Book {
        -String id
        -String title
        +loanDays() int
    }
    class Category {
        -String name
        -int loanDays
        -int finePerDay
    }
    class Loan {
        -String id
        -LocalDate borrowedOn
        -LocalDate returnedOn
        -LoanStatus status
        +giveBack(LocalDate) void
        +fine() int
    }
    class LoanStatus {
        <<enumeration>>
        ACTIVE
        RETURNED
    }
    Member "1" <-- "*" Loan
    Book "1" <-- "*" Loan
    Category "1" <-- "*" Book
    Loan --> LoanStatus""",
 catatan="Loan adalah kelas penghubung antara Member dan Book, jadi multiplicity '*' ada di sisi Loan. Enum ditandai <<enumeration>>."),
dict(id="D4", judul="Toko online (dari deskripsi)", jenis="dari deskripsi",
 soal="""Buat class diagram dari deskripsi berikut.

Seorang Customer dapat memiliki banyak Order. Sebuah Order terdiri dari satu atau lebih OrderLine; OrderLine tidak bisa ada tanpa Order. Setiap OrderLine merujuk ke satu Product dan menyimpan jumlah. Order dibayar dengan sebuah PaymentMethod (interface) yang punya method pay(int). Ada dua implementasi: CardPayment (menyimpan nomor kartu) dan CashPayment.""",
 mmd="""classDiagram
    class Customer {
        -String name
        -String email
    }
    class Order {
        -int id
        +total() int
        +pay() void
    }
    class OrderLine {
        -int quantity
        +subtotal() int
    }
    class Product {
        -String name
        -int price
    }
    class PaymentMethod {
        <<interface>>
        +pay(int) void
    }
    class CardPayment {
        -String cardNumber
        +pay(int) void
    }
    class CashPayment {
        +pay(int) void
    }
    Customer "1" --> "*" Order
    Order "1" *-- "1..*" OrderLine
    OrderLine "*" --> "1" Product
    Order --> PaymentMethod
    PaymentMethod <|.. CardPayment
    PaymentMethod <|.. CashPayment""",
 catatan="OrderLine tidak bisa ada tanpa Order, maka composition (*--). Order menyimpan PaymentMethod sebagai field, maka asosiasi (-->)."),
dict(id="D5", judul="Burung dan kebun binatang (dari kode)", jenis="dari kode",
 soal="""Buat class diagram dari kode hasil refactoring berikut.

```java
public abstract class Bird { private final String name; String name(); abstract String show(); }
public abstract class FlyingBird extends Bird { String fly(); String show(); }
public class Sparrow extends FlyingBird { }
public class Penguin extends Bird { String swim(); String show(); }
public class Zoo {
    String showTime(List<Bird> birds);
    String dailyReport(List<Bird> birds, int gramsEach);
}
```""",
 mmd="""classDiagram
    class Bird {
        <<abstract>>
        -String name
        +name() String
        +show()* String
    }
    class FlyingBird {
        <<abstract>>
        +fly() String
        +show() String
    }
    class Sparrow
    class Penguin {
        +swim() String
        +show() String
    }
    class Zoo {
        +showTime(List~Bird~) String
        +dailyReport(List~Bird~, int) String
    }
    Bird <|-- FlyingBird
    Bird <|-- Penguin
    FlyingBird <|-- Sparrow
    Zoo ..> Bird""",
 catatan="Penguin turun langsung dari Bird, bukan FlyingBird, jadi tidak mewarisi fly(). Zoo hanya memakai Bird sebagai parameter (dependency)."),
dict(id="D6", judul="Pemesanan hotel (dari kode)", jenis="dari kode",
 soal="""Buat class diagram dari kode hasil refactoring berikut.

```java
public record RoomType(String name, int ratePerNight) { }
public record Room(int number, RoomType type) { int rate(); String typeName(); }
public record Guest(String name) { }
public class Booking {
    private final Guest guest; private final Room room; private final int nights;
    int charge(); String invoiceLine();
}
public class BillingService { int total(List<Booking> bookings); }
```""",
 mmd="""classDiagram
    class RoomType {
        <<record>>
        String name
        int ratePerNight
    }
    class Room {
        <<record>>
        int number
        +rate() int
        +typeName() String
    }
    class Guest {
        <<record>>
        String name
    }
    class Booking {
        -int nights
        +charge() int
        +invoiceLine() String
    }
    class BillingService {
        +total(List~Booking~) int
    }
    Room --> RoomType
    Booking --> Guest
    Booking --> Room
    BillingService ..> Booking""",
 catatan="Komponen record di Mermaid ditulis sebagai atribut. Field bertipe kelas lain (guest, room) digambar sebagai asosiasi, bukan ditulis ulang sebagai atribut."),
dict(id="D7", judul="Akademik (dari deskripsi)", jenis="dari deskripsi",
 soal="""Buat class diagram dari deskripsi berikut.

Sebuah Jurusan memiliki banyak Mahasiswa; Mahasiswa tetap ada bila Jurusan dibubarkan. Seorang Dosen mengajar banyak MataKuliah dan sebuah MataKuliah diajar tepat satu Dosen. Mahasiswa mengambil banyak MataKuliah melalui kelas Pendaftaran yang menyimpan nilai. Dosen dan Mahasiswa sama-sama turunan dari Person (abstrak) yang memiliki nama dan method perkenalan().""",
 mmd="""classDiagram
    class Person {
        <<abstract>>
        -String nama
        +perkenalan()* String
    }
    class Dosen {
        -String nidn
        +perkenalan() String
    }
    class Mahasiswa {
        -String nrp
        +perkenalan() String
    }
    class Jurusan {
        -String nama
    }
    class MataKuliah {
        -String kode
        -String nama
        -int sks
    }
    class Pendaftaran {
        -double nilai
    }
    Person <|-- Dosen
    Person <|-- Mahasiswa
    Jurusan "1" o-- "*" Mahasiswa
    Dosen "1" --> "*" MataKuliah : mengajar
    Mahasiswa "1" --> "*" Pendaftaran
    MataKuliah "1" --> "*" Pendaftaran""",
 catatan="Mahasiswa tetap ada tanpa Jurusan: aggregation (o--). Hubungan banyak-ke-banyak dengan atribut dipecah menjadi kelas penghubung Pendaftaran."),
dict(id="D8", judul="Hasil refactoring K2 (dari kode)", jenis="dari kode",
 soal="""Buka `kasus/K2/sol/` lalu buat class diagram untuk kasir kafe hasil refactoring (MenuItem, Drink, Snack, PaymentMethod beserta turunannya, PaymentResult, ReceiptChannel beserta turunannya, Order, CashierService).
Bandingkan dengan `kasus/K2/diagram.mmd`.""",
 mmd="""classDiagram
    class MenuItem {
        <<abstract>>
        -String name
        -int price
        +name() String
        +price() int
        +kitchenTicket() Optional~String~
    }
    class Drink {
        -int sizeMl
        +kitchenTicket() Optional~String~
    }
    class Snack
    class PaymentMethod {
        <<interface>>
        +amountDue(int) int
        +pay(int) PaymentResult
    }
    class CashPayment
    class CardPayment
    class EWalletPayment
    class PaymentResult {
        <<record>>
        String message
        int change
    }
    class ReceiptChannel {
        <<interface>>
        +send(String) String
    }
    class ConsoleChannel
    class EmailChannel
    class Order {
        +pay() PaymentResult
        +kitchenTickets() List~String~
        +sendReceipt() String
    }
    class CashierService {
        +checkout(Order) String
    }
    MenuItem <|-- Drink
    MenuItem <|-- Snack
    PaymentMethod <|.. CashPayment
    PaymentMethod <|.. CardPayment
    PaymentMethod <|.. EWalletPayment
    ReceiptChannel <|.. ConsoleChannel
    ReceiptChannel <|.. EmailChannel
    Order "1" --> "*" MenuItem
    Order --> PaymentMethod
    Order --> ReceiptChannel
    CashierService ..> Order
    PaymentMethod ..> PaymentResult""",
 catatan="Cocokkan dengan kasus/K2/diagram.mmd. Yang dinilai: interface ditandai, realization memakai garis putus-putus, dan Order merupakan pusat relasi."),
]
