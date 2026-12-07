# 5. Database di Docker: PostgreSQL

## 5.1 Database bukan layanan stateless

Container PostgreSQL tetaplah database relasional penuh; container hanya mengubah cara pengemasan. **Data tidak boleh bergantung pada umur container.** Writable layer untuk file sementara, sedangkan data database memerlukan **named volume** yang dipasang kembali ketika container diganti. Volume bukan backup: kerusakan, penghapusan, atau `docker compose down -v` tetap bisa menghilangkannya.

Image resmi menjalankan berkas `.sql` dan `.sh` di `/docker-entrypoint-initdb.d` **hanya saat direktori data masih kosong**. Mengubah skrip init tidak berpengaruh bila volume lama masih dipakai.

## 5.2 Transaksi dan integritas

| Properti ACID | Arti |
|---|---|
| Atomicity | Semua perubahan berhasil atau semuanya dibatalkan |
| Consistency | Aturan integritas tetap terjaga |
| Isolation | Mengatur interaksi transaksi serentak |
| Durability | Hasil commit bertahan setelah kegagalan |

Constraint (primary key, foreign key, unique, check, not null) adalah **kontrol**, bukan dokumentasi: ia menolak data tidak valid walau aplikasi punya bug atau ada jalur tulis lain. Level isolasi menukar konsistensi dengan konkurensi; salah pilih bisa menimbulkan *lost update*.

## 5.3 Identitas, hak akses, dan secret

- **Least privilege**: akun aplikasi hanya mendapat hak yang dibutuhkan pada database, schema, table, atau function. Akun administrasi tidak dipakai aplikasi harian.
- Pisahkan role: migrasi, runtime baca-tulis, runtime baca saja, backup, observability. Dampak kredensial bocor jadi kecil.
- Kredensial **tidak** ditanam di Dockerfile, layer image, atau repository. Pakai secrets yang dipasang sebagai berkas saat runtime.
- Uji dua arah: operasi sah diterima, operasi di luar kewenangan ditolak.

## 5.4 Network dan resource

Taruh PostgreSQL di network internal dan jangan publikasikan ke semua interface host tanpa alasan. `listen_addresses`, aturan autentikasi, firewall, dan kebijakan network harus konsisten. TLS database melindungi data **dalam transit**; enkripsi volume melindungi **media**. Keduanya menyelesaikan ancaman berbeda. Database peka terhadap memori, I/O, jumlah koneksi, dan latensi storage, sehingga limit container harus ditentukan dengan hati-hati.

## 5.5 Skema dan migrasi

Skema adalah bagian artefak aplikasi dan harus **diberi versi**. Migrasi punya urutan, pemilik, kondisi awal, dan strategi rollback atau forward-fix. Perubahan destruktif dilakukan bertahap: tambah struktur yang kompatibel, pindahkan data, pindahkan aplikasi, baru hapus struktur lama. Jangan jalankan migrasi otomatis di setiap replica saat startup karena menimbulkan race condition; tunjuk satu job atau satu tahap pipeline.

## 5.6 Backup, restore, RPO, dan RTO

| Istilah | Arti |
|---|---|
| **RPO** (Recovery Point Objective) | Kehilangan data maksimum yang dapat diterima (waktu) |
| **RTO** (Recovery Time Objective) | Waktu pemulihan maksimum yang dapat diterima |

- `pg_dump` / `pg_restore` adalah backup **logis**: portabel antarversi dan bisa selektif.
- Salinan mentah filesystem volume adalah backup **fisik**: terikat versi dan konsistensinya harus dijaga.
- Backup baru berarti bila **restore sudah diuji** dan waktunya diukur.
- Enkripsi backup, pisahkan akses, dan simpan salinan di lokasi berbeda.

Tag image yang berubah dapat membawa perbedaan **major version** dan format data. Upgrade tidak dilakukan dengan sekadar mengganti tag.

> Kunci mengingat: **volume menyimpan, backup yang teruji memulihkan**.
