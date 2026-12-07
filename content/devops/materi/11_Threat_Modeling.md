# 11. Security Requirements dan Threat Modeling

## 11.1 Apa itu threat modeling

Proses terstruktur untuk memahami sistem, membayangkan kejadian merugikan, menentukan tindakan, dan memeriksa apakah tindakan itu cukup. Ia **bukan ramalan** yang menjamin semua serangan ditemukan; ia model kerja yang harus diperbarui saat sistem berubah.

| Istilah | Arti |
|---|---|
| **Aset** | Sesuatu bernilai yang dilindungi (data, token, log audit, ketersediaan, reputasi) |
| **Ancaman** | Kejadian atau tindakan yang berpotensi merugikan |
| **Kerentanan** | Kelemahan yang bisa dimanfaatkan |
| **Kontrol** | Tindakan untuk mengurangi risiko |
| **Risiko** | Kombinasi **likelihood** dan **impact** |

## 11.2 Langkah kerja

1. **Scope dan asumsi**: sistem, fitur, data, lingkungan. Terlalu luas membuat diskusi dangkal; terlalu sempit menyembunyikan dependensi.
2. **Aset, aktor, entry point, attack surface**.
3. **Data-flow diagram (DFD)** dengan trust boundary.
4. **Temukan ancaman** (STRIDE).
5. **Nilai dan prioritaskan risiko**.
6. **Tulis security requirement** yang dapat diuji.
7. **Matriks keterlacakan**: ancaman ke requirement ke test ke evidence.

## 11.3 DFD dan trust boundary

Elemen DFD: **entitas eksternal**, **proses**, **data store**, **data flow**. **Trust boundary** adalah garis tempat tingkat kepercayaan berubah, misalnya antara browser dan API, atau antara API dan database. Trust boundary **tidak selalu sama** dengan batas jaringan; dua service di network yang sama bisa berbeda tingkat kepercayaan.

## 11.4 STRIDE

| Huruf | Ancaman | Sifat yang dilanggar | Kontrol umum |
|---|---|---|---|
| **S** | Spoofing, menyamar | Autentikasi | MFA, token tervalidasi |
| **T** | Tampering, mengubah data | Integritas | Signature, checksum, constraint |
| **R** | Repudiation, menyangkal tindakan | Non-repudiation | Log audit |
| **I** | Information disclosure | Kerahasiaan | Enkripsi, otorisasi |
| **D** | Denial of service | Ketersediaan | Rate limit, resource limit |
| **E** | Elevation of privilege | Otorisasi | Least privilege, cek di server |

STRIDE adalah **pemicu**, bukan daftar ancaman yang selalu lengkap. Abuse case di luar STRIDE tetap perlu dipikirkan.

## 11.5 Risiko dan residual risk

Matriks kualitatif tiga tingkat cukup selama kriterianya didefinisikan. **Inherent risk** adalah risiko sebelum kontrol; **residual risk** sisa setelah kontrol. Catat asumsi, pemilik risiko, mitigasi, dan risiko residual. **Penerima risiko** adalah pemilik bisnis yang berwenang, bukan developer sendirian.

## 11.6 Requirement yang dapat diuji

"Sistem harus aman" tidak bisa diuji. Requirement yang baik punya subjek, kondisi, perilaku, dan bukti:

> API perubahan nilai harus menolak token tanpa role dosen dengan HTTP 403, mencatat subjek, waktu, mata kuliah, dan hasil keputusan, serta tidak menyimpan token di log.

**Acceptance criterion** menyatakan cara memutuskan terpenuhi atau tidak. Status 403 saja belum membuktikan penolakan **tanpa efek samping**; periksa juga bahwa data tidak berubah.

## 11.7 Threat model yang hidup

Simpan bersama dokumentasi arsitektur dan beri versi. Pembaruan dipicu perubahan trust boundary, autentikasi, tipe data, endpoint publik, dependensi kritis, hak akses, atau lingkungan deploy. Review singkat di pull request cukup untuk banyak perubahan; yang berisiko tinggi butuh review lintas peran.

> Kunci mengingat: **threat ke requirement ke test ke evidence**. Rantai yang putus berarti kontrol tak terbukti.
