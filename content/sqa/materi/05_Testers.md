# 5. Testers: Alpha dan Beta Testing

**Testers** membahas pengujian berdasarkan **siapa yang melakukan** pengujian. Ada dua jenis.

| Jenis | Penguji |
|---|---|
| **Alpha testing** | Tester dari **tim internal developer** |
| **Beta testing** | Tester dari **tim yang mewakili user** |

> Kunci mengingat: **Alpha = diuji orang dalam. Beta = diuji perwakilan pengguna.**

## 5.1 Alpha Testing

Pengujian yang dilakukan oleh **tester dari tim internal developer**, di **lingkungan internal**, **sebelum** software diuji oleh pihak yang mewakili pengguna.

Tujuan:

- Menemukan defect sebelum software diuji oleh user.
- Memastikan fungsi utama software berjalan.
- Menemukan masalah sejak tahap pengembangan.

**Contoh.** Tim developer membuat aplikasi inventaris. Sebelum diberikan kepada calon pengguna, tim internal menguji fitur login, tambah produk, edit produk, dan hapus produk. Itulah alpha testing.

## 5.2 Beta Testing

Pengujian yang dilakukan oleh **tester dari tim yang mewakili user**, sehingga software dinilai dari **perspektif pengguna sebenarnya**.

Tujuan:

- Mendapat **feedback** dari pengguna.
- Menemukan masalah dalam **penggunaan nyata**.
- Mengetahui apakah software sudah **sesuai kebutuhan** pengguna.

**Contoh.** Aplikasi inventaris diberikan kepada beberapa staf gudang untuk dicoba: menambah produk, memeriksa stok, melakukan transaksi barang. Mereka memberikan feedback atas masalah yang ditemukan. Itulah beta testing.

### Catatan penting dalam Agile

Beta testing **tidak harus dilakukan di akhir seluruh proses development**. Dalam Agile, pengujian oleh perwakilan user dapat dilakukan **selama pengembangan**, melalui **iterasi atau increment**.

```mermaid
flowchart LR
  subgraph Iterasi1["Iterasi 1"]
    A1["Alpha<br/>tim internal"] --> B1["Beta<br/>perwakilan user"]
  end
  subgraph Iterasi2["Iterasi 2"]
    A2["Alpha"] --> B2["Beta"]
  end
  Iterasi1 --> Iterasi2
```

Gambar di atas menunjukkan bahwa pasangan alpha dan beta dapat **berulang di tiap iterasi**, bukan satu kali di ujung proyek.

## 5.3 Perbedaan Alpha dan Beta

| Alpha Testing | Beta Testing |
|---|---|
| Dilakukan oleh **tim internal developer** | Dilakukan oleh **pihak yang mewakili user** |
| Lingkungan internal | Kondisi penggunaan yang **lebih nyata** |
| Sebelum pengujian oleh perwakilan user | Melibatkan **perspektif pengguna** |
| Fokus menemukan masalah secara internal | Fokus memperoleh feedback dan masalah dari penggunaan |

## 5.4 Titik halus yang sering diujikan

### Yang membedakan adalah siapa, bukan kapan atau seberapa sulit

Alpha dan beta dibedakan **berdasarkan pelaku**. Karena itu, di Agile urutan "alpha dulu, beta belakangan" berlaku **dalam satu increment**, tetapi beta tidak harus menunggu seluruh produk selesai.

### Alpha tidak berarti "belum matang"

Alpha adalah soal pelaku (internal), bukan tingkat kualitas. Software yang sangat matang tetap bisa diuji secara alpha oleh tim internal pada rilis berikutnya.

### Tester internal tidak otomatis alpha untuk semua kegiatan

Label alpha mengikuti **pelaku pengujian**. Bila perwakilan user terlibat menguji, itu mengarah ke beta. Bila hanya tim developer atau tim internal perusahaan pembuat, itu alpha.

### Alpha/beta bukan level pengujian

Unit, integration, system, dan acceptance adalah **tingkat** pengujian (masuk kelompok Correctness di peta model). Alpha dan beta menjawab pertanyaan lain: **siapa** yang menguji. Pengujian sistem bisa dilakukan secara alpha, dan pengujian yang melibatkan perwakilan user bisa membahas fungsi yang sama.

### Beta menghasilkan feedback yang tidak didapat di dalam

Orang internal terbiasa dengan aplikasinya. Perwakilan user memakai aplikasi dengan **kebiasaan dan data nyata**, sehingga menemukan masalah yang luput dari tim internal (alur membingungkan, istilah asing, data yang tak terduga).

### Pengaruh dimensi lain

| Skenario | Label lain yang masuk akal |
|---|---|
| Staf gudang mencoba aplikasi sambil mencatat keluhan | Beta + Manual + Black box |
| Tim QA internal menjalankan skrip regression tiap malam | Alpha + Automated + Regression |
| Developer menjalankan unit test miliknya sendiri | Alpha + Automated + White box |

## 5.5 Ringkasan bab

- Dimensi Testers: **siapa** yang menguji.
- **Alpha**: tim internal developer, lingkungan internal, sebelum perwakilan user menguji.
- **Beta**: tim yang mewakili user, penggunaan lebih nyata, menghasilkan feedback.
- Dalam Agile, beta **tidak harus di akhir**: bisa di tiap iterasi atau increment.
- Alpha/beta berbeda dari tingkat pengujian (unit, integration, system, acceptance).
