# 3. Code Transparency: White, Grey, dan Black Box

**Code Transparency** membahas pengujian berdasarkan **seberapa banyak informasi tentang struktur internal kode yang diketahui atau dapat diakses tester**. Ada tiga jenis.

| Jenis | Tester tahu apa? |
|---|---|
| **White box** (glass box) | Seluruh struktur internal dan source code |
| **Grey box** (gray box) | **Sebagian** struktur internal atau arsitektur |
| **Black box** | **Tidak** tahu struktur kode maupun arsitektur internal |

> Kunci mengingat: **White = tahu isi kode. Grey = tahu sebagian. Black = tidak tahu isi kode.**

```mermaid
flowchart LR
  B["Black box<br/>input → output"] --- G["Grey box<br/>sebagian arsitektur"] --- W["White box<br/>seluruh kode"]
```

Dimensi ini diukur dari **informasi yang dimiliki tester**, bukan dari cara tester menjalankan aplikasi. Tester white box tetap bisa menjalankan pengujian lewat layar. Yang membuatnya white box adalah ia **memakai pengetahuan tentang kode** untuk merancang pengujian.

## 3.1 White Box / Glass Box Testing

Pengujian dengan **mengetahui struktur internal dan source code**. Tester melihat bagaimana program bekerja dari dalam.

Fokus pengujian:

- Struktur kode
- Logika program
- Alur eksekusi
- Kondisi dan percabangan

**Contoh:**

```java
if (username.equals("admin") && password.equals("123")) {
    return "Login berhasil";
} else {
    return "Login gagal";
}
```

Tester memeriksa:

- Apakah kondisi username **dan** password sudah benar?
- Apakah bagian `if` berjalan sesuai kondisi?
- Apakah bagian `else` berjalan ketika input salah?

Karena melihat kodenya, tester tahu ada **dua jalur** (if dan else) dan **dua syarat** yang digabung dengan `&&`, lalu merancang input untuk menjalankan tiap jalur.

| Input | Jalur yang dijalankan | Hasil |
|---|---|---|
| admin / 123 | `if` (kedua syarat benar) | Login berhasil |
| admin / 999 | `else` (syarat kedua salah) | Login gagal |
| budi / 123 | `else` (syarat pertama salah) | Login gagal |

Perhatikan: dari luar, tester black box hanya bisa menebak input mana yang menarik. Tester white box **tahu persis** kombinasi mana yang perlu diuji karena melihat kondisinya.

## 3.2 Grey Box / Gray Box Testing

Pengujian dengan **mengetahui sebagian** struktur internal atau arsitektur. Tester tidak tahu seluruh detail kode, tetapi punya informasi internal tertentu.

**Contoh.** Tester tahu bahwa sistem login memeriksa username dan password **lewat database**, tetapi tidak tahu seluruh source code proses login. Tester kemudian menguji:

- Apakah data login diperiksa melalui database?
- Apakah sistem merespons benar ketika data ditemukan?
- Apakah sistem menangani data yang tidak ditemukan dengan benar?

Pengetahuan yang bersifat **arsitektural** (database apa yang dipakai, tabel mana yang disentuh, lapisan apa saja yang ada) termasuk informasi grey box. Tester dapat memakainya untuk memeriksa langsung data di database setelah mencoba sebuah fitur dari layar.

## 3.3 Black Box Testing

Pengujian **tanpa mengetahui struktur kode maupun arsitektur internal**. Tester fokus pada input dan output.

Fokus pengujian:

- Input yang diberikan
- Output yang dihasilkan
- Kesesuaian hasil dengan **requirement**

**Contoh (halaman login):**

| Input | Expected Output |
|---|---|
| Username dan password benar | Login berhasil |
| Password salah | Login gagal |
| Username kosong | Muncul pesan validasi |

Tester hanya memeriksa apakah hasilnya sesuai harapan, tanpa perlu tahu source code. Acuannya adalah **requirement/spesifikasi**, bukan kode.

## 3.4 Perbandingan

| | White box | Grey box | Black box |
|---|---|---|---|
| Akses kode | Seluruh | Sebagian (struktur/arsitektur) | Tidak ada |
| Acuan merancang test | Kode, logika, percabangan | Arsitektur + requirement | Requirement |
| Fokus | Struktur kode, alur eksekusi, kondisi | Interaksi antar komponen, data internal | Input dan output |
| Contoh | Menguji tiap cabang `if/else` | Tahu login memakai database, lalu cek responsnya | Mengetik data di form login |
| Yang tidak terlihat | (hampir tidak ada) | Detail kode lengkap | Seluruh bagian dalam |

## 3.5 Titik halus yang sering diujikan

### Yang dilihat adalah informasi, bukan layar

Pengujian lewat antarmuka tidak otomatis berarti black box. Bila tester membaca kode lebih dulu untuk memilih input, pengujiannya **white box** walaupun ia mengetik di form biasa.

### Spesifikasi perilaku bukan struktur internal

Dokumen yang menjelaskan *apa yang harus dilakukan sistem* (requirement, aturan bisnis, kontrak input/output) tidak membuka struktur internal. Pengujian berbasis dokumen semacam itu tetap **black box**. Yang menggeser ke grey adalah informasi tentang **bagaimana sistem tersusun di dalam** (misalnya database, komponen, alur antar lapisan).

### Tester tidak perlu "pilih satu selamanya"

Satu proyek bisa memakai ketiganya: developer melakukan white box pada unit, tester QA memakai black box atau grey box pada sistem. Yang diukur adalah informasi yang dipegang tester saat **pengujian tertentu**.

### Kelebihan dan batasan

| | Kelebihan | Batasan |
|---|---|---|
| **White box** | Menemukan kesalahan logika dan cabang yang tidak teruji | Butuh kemampuan membaca kode; terpaku pada implementasi |
| **Grey box** | Seimbang: sudut pandang pengguna + pengetahuan arsitektur | Informasi parsial bisa menyesatkan asumsi |
| **Black box** | Mirip pengguna asli; tidak bergantung pada bahasa/implementasi | Bisa melewatkan cabang kode yang tidak tersentuh input |

## 3.6 Ringkasan bab

- Tiga jenis berdasarkan seberapa banyak tester tahu kode: **white (semua), grey (sebagian), black (tidak ada)**.
- White box fokus pada struktur, logika, alur, dan percabangan kode.
- Grey box memakai pengetahuan sebagian, contohnya tahu bahwa login memakai database.
- Black box hanya melihat input dan output dibanding requirement.
- Yang menentukan label adalah **informasi yang dipegang tester**, bukan cara ia menjalankan aplikasi.
