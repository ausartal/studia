# 4. Web Service: Nginx, Reverse Proxy, dan TLS

## 4.1 Peran web service

Apache httpd dan Nginx dapat berperan sebagai **origin server**, penyaji berkas statis, atau **reverse proxy**. Reverse proxy menerima koneksi client, menerapkan kebijakan di depan, lalu meneruskan permintaan ke service internal.

Yang dipusatkan oleh reverse proxy:

- terminasi TLS,
- routing berdasarkan host atau path (misal `/api` ke backend),
- batas ukuran request dan pencatatan akses,
- header keamanan,
- penyembunyian backend (port backend tak dipublikasikan ke host).

Reverse proxy **bukan pengganti** kontrol pada aplikasi. Validasi input, autentikasi, otorisasi, dan sesi tetap tanggung jawab aplikasi.

## 4.2 Header terpercaya

Backend perlu tahu host tujuan, skema, dan alamat client asli. Informasi itu dibawa header `Host`, `X-Forwarded-For`, dan `X-Forwarded-Proto`. Header ini **hanya bisa dipercaya bila backend dipastikan hanya menerima trafik dari proxy sah**. Bila backend bisa diakses langsung dari luar, penyerang bisa memalsukan header untuk memengaruhi audit log, pembuatan URL, atau keputusan keamanan. Karena itu daftar proxy terpercaya harus dibatasi.

## 4.3 TLS dan siklus sertifikat

TLS menjaga **kerahasiaan dan integritas** data saat transit dan membantu client memverifikasi identitas server.

| Pertanyaan | Jawaban |
|---|---|
| TLS termination | TLS diakhiri di proxy, backend menerima HTTP biasa. Sertifikat terpusat, tetapi hop proxy ke backend tidak terenkripsi |
| End-to-end TLS | Koneksi proxy ke backend tetap terenkripsi |
| Self-signed | Cukup untuk belajar mekanisme, tidak dipercaya browser otomatis |
| Produksi | Sertifikat dari CA tepercaya, nama host sesuai, diperbarui sebelum kedaluwarsa |

Private key adalah rahasia. Menaruhnya di bind mount memperluas siapa yang bisa membacanya, jadi izin berkas dan lokasi penyimpanan perlu dikontrol.

## 4.4 Availability dan failure mode

- **Timeout terlalu panjang** menahan worker dan memperbesar risiko kehabisan resource. **Terlalu pendek** menolak request yang sebenarnya valid.
- Status container `running` tidak membuktikan aplikasi siap. Bedakan liveness dan readiness.
- Reverse proxy harus bisa membedakan kegagalan koneksi, timeout, dan respons aplikasi yang sah.

## 4.5 Konfigurasi sebagai kode

Virtual host, route, header, sertifikat, dan timeout diperlakukan seperti kode: direview, diuji sintaksnya (`nginx -t`), diuji integrasi, dan diberi versi. Rollback bukan sekadar mengembalikan berkas lama; kompatibilitas aplikasi, cache, sertifikat, dan koneksi aktif ikut diperhitungkan.

## 4.6 Log web

Access log dan error log menjadi bahan debugging dan audit. Nginx dan Apache berbeda format default, jadi parser log harus disesuaikan, atau format diseragamkan menjadi JSON agar mudah diproses di bab logging.

> Kunci mengingat: proxy menyederhanakan **pintu depan**, tetapi kepercayaan pada header dan keamanan aplikasi tetap harus dibuktikan.
