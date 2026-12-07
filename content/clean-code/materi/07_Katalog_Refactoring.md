# 7. Katalog Teknik Refactoring

Semua teknik yang muncul di materi, dikelompokkan menurut tujuannya. Untuk tiap teknik: **kapan dipakai** dan **langkah mekaniknya**. Hafalkan pasangan *smell → teknik* di tabel akhir bab.

## 7.1 Menyusun ulang method

| Teknik | Kapan dipakai | Mekanik singkat |
|---|---|---|
| **Extract Method** | Potongan kode bisa diberi nama yang menjelaskan tujuannya | Buat method baru, pindahkan potongan, ganti dengan pemanggilan; kirim variabel yang dibutuhkan sebagai parameter |
| **Inline Method** | Isi method sama jelasnya dengan namanya, atau hanya meneruskan | Ganti pemanggilan dengan isinya, hapus method |
| **Replace Temp with Query** | Variabel sementara menyimpan hasil ekspresi | Jadikan ekspresi itu method, ganti variabel dengan pemanggilan |
| **Replace Parameter with Method** | Parameter bisa didapat method sendiri | Hapus parameter, ambil nilainya lewat pemanggilan di dalam method |
| **Remove Parameter** | Parameter tidak terpakai | Hapus dari signature dan semua pemanggil |
| **Parameterize Method** | Beberapa method hampir sama, beda nilai | Satukan dengan parameter pembeda |
| **Replace Parameter with Explicit Methods** | Satu method bercabang berdasarkan parameter aksi sederhana | Pecah per aksi jadi method terpisah |
| **Rename Method / Rename Variable** | Nama tidak menjelaskan maksud | Ubah nama di deklarasi dan semua pemakaian |
| **Decompose Conditional** | Kondisi `if` rumit | Ekstrak kondisi dan isi cabang ke method bernama jelas |

## 7.2 Memindahkan fitur antar object

| Teknik | Kapan dipakai | Mekanik singkat |
|---|---|---|
| **Move Method** | Method lebih banyak memakai class lain | Salin method ke class tujuan, sesuaikan, ganti pemanggil, hapus yang lama |
| **Move Field** | Field lebih banyak dipakai class lain | Pindahkan field, ubah akses di pemakai |
| **Extract Class** | Satu class mengerjakan dua tanggung jawab atau lebih | Buat class baru, pindahkan field dan method terkait, hubungkan lewat referensi |
| **Inline Class** | Class tidak berarti lagi | Pindahkan semua fitur ke class lain, hapus class |
| **Hide Delegate** | Klien menelusuri rantai objek | Tambah method di server yang membungkus rantai |
| **Remove Middle Man** | Class hanya meneruskan | Klien langsung memanggil objek tujuan, hapus perantara |

## 7.3 Mengorganisasi data

| Teknik | Kapan dipakai | Mekanik singkat |
|---|---|---|
| **Replace Data Value with Object** | Nilai primitif punya perilaku/aturan | Buat class (atau `record`), ganti field primitif |
| **Replace Type Code with Class** | Kode tipe primitif tanpa perilaku berbeda | Buat class/`enum` sebagai pengganti |
| **Replace Type Code with Subclasses** | Kode tipe memengaruhi perilaku | Buat subclass per tipe, pindahkan perilaku |
| **Encapsulate Field** | Field `public`/package diakses langsung | Jadikan `private`, tambah getter/setter atau method perilaku |
| **Introduce Parameter Object** | Sekumpulan parameter selalu bersama | Buat class untuk kumpulan itu, ganti parameter |
| **Preserve Whole Object** | Mengambil beberapa nilai dari object lalu mengirimnya | Kirim object utuh |

## 7.4 Menyederhanakan conditional

| Teknik | Kapan dipakai | Mekanik singkat |
|---|---|---|
| **Replace Conditional with Polymorphism** | `switch`/`if` berdasarkan tipe, sudah ada hierarki | Pindahkan tiap cabang ke method override di subclass |
| **Replace Type Code with State/Strategy** | Tipe berubah-ubah atau algoritma bisa dipertukarkan | Buat objek state/strategy, delegasikan |
| **Introduce Null Object** | Pengecekan `null` berulang | Buat objek "kosong" yang berperilaku netral |

## 7.5 Menangani generalisasi (inheritance)

| Teknik | Kapan dipakai | Mekanik singkat |
|---|---|---|
| **Extract Superclass** | Beberapa class berbagi fitur sama | Buat superclass, naikkan fitur sama |
| **Extract Subclass** | Fitur hanya dipakai sebagian instance | Buat subclass, turunkan fitur khusus |
| **Extract Interface** | Beberapa class berbagi subset operasi | Deklarasikan interface, implementasikan |
| **Pull Up Method** | Method sama di beberapa subclass | Naikkan ke superclass |
| **Collapse Hierarchy** | Superclass dan subclass nyaris sama | Gabungkan menjadi satu class |
| **Replace Inheritance with Delegation** | Subclass memakai sebagian kecil superclass, bukan is-a | Ganti `extends` dengan field has-a dan delegasi |
| **Remove Dead Code** | Tidak dipakai | Hapus dan pastikan compile |

## 7.6 Tabel hafalan: smell → teknik

| Smell | Teknik utama (hafalkan) | Teknik tambahan |
|---|---|---|
| Long Method | Extract Method | Replace Temp with Query, Introduce Parameter Object, Preserve Whole Object |
| Large Class | Extract Class | Extract Subclass, Extract Interface |
| Long Parameter List | Introduce Parameter Object | Preserve Whole Object, Replace Parameter with Method |
| Primitive Obsession | Replace Data Value with Object | Replace Type Code with Class / Subclasses |
| Data Clumps | Extract Class | Introduce Parameter Object |
| Alternative Classes with Different Interfaces | Rename Methods | Move Method, Add Parameter, Parameterize Method, Extract Superclass, hapus class |
| Refused Bequest | Replace Inheritance with Delegation | Extract Superclass |
| Switch Statement | Replace Conditional with Polymorphism | Extract+Move Method, Type Code→Subclasses/State/Strategy, Parameter→Explicit Methods, Null Object |
| Temporary Field | Extract Class | Introduce Null Object |
| Divergent Change | Extract Class | Extract Superclass / Subclass |
| Shotgun Surgery | Move Method + Move Field | Inline Class |
| Parallel Inheritance Hierarchies | Hubungkan hierarki + Move Method/Field | Hapus hierarki duplikat |
| Feature Envy | Move Method | Extract Method (dulu) |
| Inappropriate Intimacy | Move Method/Field | Extract Class, Hide Delegate, Encapsulate Field |
| Message Chain | Hide Delegate | Extract Method |
| Middle Man | Remove Middle Man | Inline Method |
| Comments | Rename Variable / Method | Extract Method |
| Duplicate Code | Extract Method | Pull Up Method, Extract Class |
| Data Class | Move Method | Encapsulate Field, Extract Method |
| Dead Code | Remove Dead Code | - |
| Lazy Class | Inline Class | - |
| Speculative Generality | Collapse Hierarchy | Inline Class, Inline Method, Remove Parameter |
