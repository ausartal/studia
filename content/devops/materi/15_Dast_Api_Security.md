# 15. DAST, API Security Testing, dan Regression

## 15.1 DAST

**DAST** menguji aplikasi **yang sedang berjalan** dari sisi yang dapat dijangkau penguji. Ia mengamati perilaku nyata hasil kombinasi kode, framework, reverse proxy, middleware, konfigurasi, dependensi, data, dan runtime.

| | SAST | DAST |
|---|---|---|
| Objek | Source atau representasi program | Aplikasi berjalan |
| Waktu | Dini | Setelah ada deployment uji |
| Kekuatan | Lokasi tepat di kode | Melihat konfigurasi dan integrasi nyata |
| Kelemahan | Tak melihat runtime | Sulit memetakan temuan ke baris kode |

Zero alert pada scan **tidak membuktikan** aplikasi bebas kerentanan: cakupan bisa terbatas oleh spider, autentikasi, atau data.

## 15.2 Passive, active, dan keselamatan

- **ZAP Baseline**: spider terbatas, lalu **passive scan** atas pesan HTTP yang dikunjungi (header keamanan, cookie, cache, informasi terpapar). **Tidak** menyerang aktif.
- **Active scan**: mengirim payload serangan; dapat mengubah data atau menjatuhkan layanan, jadi hanya pada target yang **diotorisasi**, di lab atau staging, dengan scope jelas.
- **ZAP API Scan**: mengimpor OpenAPI, SOAP, atau GraphQL dan menjalankan scan aktif yang disesuaikan.

Uji hanya sistem yang Anda miliki atau berizin menguji.

## 15.3 Test oracle dan evidence

Oracle menilai apakah hasil benar. Jangan hanya memeriksa "bukan 500". Periksa **status, body, header, identitas, dan efek samping**. GET seharusnya aman dan idempoten secara semantik, tetapi aplikasi masih bisa menulis log atau mengubah state; verifikasi lewat pengamatan ke sistem. Simpan evidence yang dapat direproduksi.

## 15.4 API sebagai attack surface terstruktur

**OpenAPI** mendeskripsikan endpoint, parameter, body, respons, dan skema keamanan secara terbaca mesin. Schema meningkatkan cakupan, tetapi bukan kebenaran mutlak: endpoint tak terdokumentasi dan perilaku di luar schema jadi **blind spot**.

Acuan: **OWASP WSTG** (metodologi uji), **ASVS** (requirement verifikasi), **API Security Top 10**. Mereka acuan, bukan daftar periksa yang otomatis lengkap.

| Singkatan | Arti |
|---|---|
| **BOLA** | Broken Object Level Authorization: mengakses objek milik orang lain dengan mengganti ID |
| **BFLA** | Broken Function Level Authorization: memanggil fungsi yang bukan hak perannya (misal fungsi admin) |

## 15.5 Autentikasi, otorisasi, state

Scan terautentikasi bukan sekadar mengisi username dan password: scanner perlu tahu request login, manajemen sesi, indikator login/logout, refresh token, anti-CSRF, redirect, dan role. **Login berhasil belum membuktikan otorisasi benar**: uji juga peran berbeda terhadap objek berbeda.

## 15.6 Property-based dan contract testing

**Schemathesis** membangkitkan kasus dari OpenAPI/GraphQL dan memeriksa properti: kesesuaian status code, skema respons, dan server error. **Property-based testing** mengeksplorasi banyak kombinasi input dan mengecilkan kegagalan jadi contoh minimal. Simpan **seed** untuk reproduksi; seed saja belum cukup, versi schema dan lingkungan juga dicatat.

## 15.7 Security regression

Test otomatis yang memastikan kelemahan yang sudah diperbaiki **tidak muncul lagi**. Tempatkan sedekat mungkin dengan akar masalah:

| Lapisan | Contoh |
|---|---|
| Unit test | Fungsi otorisasi |
| Integration test | Middleware, kebijakan database |
| API test | Perilaku role terhadap objek |
| DAST | Konfigurasi dan header |

Pasangkan **test positif** (yang sah berhasil) dengan **test negatif** (yang tak sah ditolak). Contoh perbaikan BOLA: cek `item.owner == user`, bila tidak, kembalikan 403.

Gate harus membedakan **tool failure**, **coverage failure**, **confirmed vulnerability**, dan **accepted risk**. **Alert filter** hanya dibenarkan dengan evidence, pemilik, dan masa tinjau.

> Kunci mengingat: otentikasi bertanya "siapa", BOLA dan BFLA terjadi ketika **"boleh apa"** tak diperiksa per objek dan per fungsi.
