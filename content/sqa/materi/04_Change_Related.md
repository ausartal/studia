# 4. Change-Related: Confirmation dan Regression Testing

**Change-Related** membahas pengujian yang dilakukan **setelah ada perubahan** pada software. Perubahan bisa berupa:

- Penambahan fitur
- Perbaikan bug (*defect removal*)
- Modifikasi fitur yang sudah ada

Ada dua jenis pengujian, dengan pertanyaan yang berbeda.

| Jenis | Pertanyaan | Arah |
|---|---|---|
| **Confirmation / Re-Testing** | Apakah perubahannya **berhasil**? | Ke bagian yang diubah |
| **Regression** | Apakah perubahannya **merusak yang lain**? | Ke bagian lain yang mungkin terdampak |

```mermaid
flowchart TD
  D["Developer mengubah software"] --> C["Confirmation<br/>apakah perubahan berhasil?"]
  D --> R["Regression<br/>apakah bagian lain tetap normal?"]
```

## 4.1 Confirmation Testing / Re-Testing

Pengujian untuk **menguji dan mengonfirmasi perubahan yang dilakukan developer**. Tujuannya memastikan masalah yang diperbaiki sudah benar-benar selesai, atau fitur baru sudah berjalan.

Ada dua kondisi:

1. **Penambahan fitur**: apakah fitur baru itu berjalan sesuai harapan?
2. **Perbaikan defect**: apakah defect itu sudah benar-benar hilang?

**Contoh.** Sebelumnya login bermasalah: pengguna tidak bisa masuk walaupun password benar. Developer memperbaikinya. Tester menjalankan **kembali test case yang sama** dengan password yang benar. Bila kini berhasil login, perbaikan **terkonfirmasi**.

Alasan disebut *re-testing*: test case yang dulu **gagal** dijalankan **ulang** untuk melihat apakah sekarang lulus.

## 4.2 Regression Testing

Pengujian untuk memastikan **perubahan yang dilakukan developer tidak menyebabkan defect pada bagian atau modul lain**. Fitur yang sebelumnya sudah berjalan harus **tetap** berjalan.

**Contoh.** Aplikasi punya fitur Login, Register, Dashboard, Logout. Developer memperbaiki **Login**. Setelah itu tester tidak hanya menguji Login, tetapi memeriksa **Register, Dashboard, dan Logout** tetap normal.

Mengapa? Karena perubahan di satu bagian bisa memengaruhi bagian lain (kode dipakai bersama, data dibagi, urutan alur terhubung).

Nama *regression* berarti "kemunduran": fitur yang tadinya baik **mundur** menjadi rusak akibat perubahan.

## 4.3 Perbedaan Confirmation dan Regression

| | Confirmation (Re-Testing) | Regression |
|---|---|---|
| Tujuan | Memastikan **perubahan berhasil** | Memastikan **perubahan tidak merusak bagian lain** |
| Fokus | Bagian yang **diperbaiki atau ditambahkan** | Bagian lain yang **mungkin terdampak** |
| Test case | Test case yang **gagal sebelumnya** (atau test baru untuk fitur baru) | Test case yang **sebelumnya lulus** |
| Contoh | Bug login diperbaiki. Apakah login sekarang berhasil? | Setelah login diperbaiki, apakah register, dashboard, logout tetap normal? |

Ilustrasi sederhana. Developer memperbaiki fitur login:

- **Confirmation:** apakah login sudah berhasil?
- **Regression:** apakah fitur lain tetap berjalan?

> Kunci mengingat: **Confirmation = memastikan perubahan sudah benar. Regression = memastikan perubahan tidak merusak bagian lain.**

## 4.4 Urutan dan hubungan keduanya

Praktik yang umum: **confirmation dulu, regression sesudahnya**.

1. Confirmation: apakah perbaikannya bekerja? Bila belum, kembalikan ke developer. Tidak ada gunanya menguji dampak dari perubahan yang belum benar.
2. Regression: bila perbaikan sudah terkonfirmasi, jalankan test untuk memastikan bagian lain aman.

Keduanya **saling melengkapi**, bukan saling menggantikan. Lulus confirmation tidak menjamin lulus regression, dan sebaliknya.

## 4.5 Titik halus yang sering diujikan

### Hasil confirmation tidak menjamin hal lain aman

Bug login terbukti hilang (confirmation lulus), tetapi register ikut rusak. Itu **regression yang gagal**, dan harus dicatat sebagai defect baru.

### Regression tidak berlaku hanya untuk bug

Regression dilakukan setelah **segala jenis perubahan**: fitur baru, perbaikan, atau modifikasi. Menambah fitur baru juga bisa merusak fitur lama.

### Regression itu kandidat utama automation

Test regression **diulang** setiap ada perubahan dan jumlahnya cenderung banyak. Itu sebabnya automated testing sering dikaitkan dengan regression. Namun regression **bisa dilakukan manual**, dan automation **bisa dipakai untuk confirmation**. Dua dimensi ini tidak saling mengunci.

### Seberapa luas regression?

Tidak selalu seluruh sistem. Cakupan dipilih berdasarkan **bagian yang mungkin terdampak** dan **risikonya**. Perubahan kecil di modul terisolasi tidak memerlukan regression sebesar perubahan di komponen yang dipakai semua fitur.

### Re-testing bukan mengulang tanpa tujuan

Re-testing menargetkan **defect tertentu** yang sudah dilaporkan. Mengulang seluruh test suite tanpa kaitan dengan defect itu lebih dekat ke regression.

### Pengaruh dimensi lain

| Skenario | Label dimensi lain yang masuk akal |
|---|---|
| Skrip otomatis menjalankan 120 test yang sebelumnya lulus setelah rilis | Regression + Automated |
| Tester mengetik ulang data yang dulu menyebabkan error | Confirmation + Manual |
| Developer menulis unit test yang gagal sebelum perbaikan dan lulus sesudahnya | Confirmation + Automated + White box |

## 4.6 Ringkasan bab

- Change-Related: pengujian **setelah perubahan** (fitur baru, perbaikan bug, modifikasi).
- **Confirmation / re-testing**: apakah perubahannya **berhasil**; fokus bagian yang berubah.
- **Regression**: apakah **bagian lain tetap normal**; fokus area terdampak.
- Biasanya confirmation dulu, regression sesudahnya. Keduanya saling melengkapi.
- Regression sering diotomatisasi, tetapi tidak harus.
