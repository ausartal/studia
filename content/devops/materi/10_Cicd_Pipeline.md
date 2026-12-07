# 10. CI/CD Pipeline: Gitea, Drone, Registry, dan Deploy

## 10.1 CI, continuous delivery, continuous deployment

| Istilah | Arti | Kendali |
|---|---|---|
| **Continuous Integration** | Menggabungkan perubahan sering ke repositori bersama dan memverifikasinya otomatis | Memperpendek jarak antara cacat dan umpan balik |
| **Continuous Delivery** | Artefak lulus verifikasi selalu siap rilis | Keputusan ke produksi masih manual |
| **Continuous Deployment** | Perubahan lulus gate otomatis ke produksi | Butuh gate dan rollback yang kuat |

Pipeline adalah **sistem kendali sosio-teknis**, bukan sekadar skrip build.

## 10.2 Pipeline sebagai target serangan

Pipeline memegang hak istimewa tinggi: runner membaca source, mengambil secret, mengunduh dependensi, membangun image, menulis ke registry, kadang mengakses host deployment.

- Runner dikompromi, artefak bisa diubah **tanpa mengubah source**.
- Token repositori dikompromi, perubahan berbahaya bisa dimasukkan.
- Tag mutable di registry bisa diganti.
- Secret bocor lewat log memberi akses persisten.

Peta lab: **Gitea** (repo) ke **Drone** (server dan runner) ke **registry** ke **runtime**.

## 10.3 Pipeline-as-code dan protected branch

Definisi pipeline disimpan di repositori sehingga dapat direview, diberi versi, dan diaudit. Risikonya: siapa yang bisa mengubah file pipeline bisa mencoba mengambil secret, memasang volume host, meminta mode privileged, atau mengganti tujuan deploy. Maka **pipeline, Dockerfile, manifest, dan kebijakan diperlakukan sebagai kode kritis**. **Protected branch** membatasi push dan merge, mewajibkan review dan status check lulus.

## 10.4 Security gate berbasis risiko

Gate mengubah hasil uji menjadi keputusan: lulus, gagal, perlu persetujuan, atau diterima sementara lewat pengecualian.

- Gate "tidak boleh ada kerentanan sama sekali" jarang operasional: basis data berubah dan tidak semua temuan punya perbaikan.
- Gate yang hanya mencatat dan tak pernah menghentikan promosi tidak memberi jaminan.
- Gate yang sehat punya ambang, pemilik, jalur exception, dan bukti.

Urutan umum: gate cepat dulu (lint, unit test, SAST, secret scan), lalu yang berat (SCA, scan image, DAST).

## 10.5 Least privilege dan runner

Tiap identitas mendapat hak minimum dan durasi minimum. Token baca repositori tak perlu hak admin organisasi. Kredensial registry untuk kandidat hanya menulis namespace **kandidat**; identitas promosi punya hak terpisah untuk namespace **rilis**. Kredensial deploy dibatasi satu lingkungan. Token berumur pendek lebih baik. Memberi runner akses **Docker socket** memperluas blast radius: kompromi runner berarti kompromi host.

## 10.6 Artefak immutable

`latest` adalah penunjuk yang bisa berubah. Identitas kuat memakai **digest** kriptografis. Alur yang benar: bangun **satu** image kandidat, catat digest, pindai, lalu **promosikan digest yang sama tanpa rebuild**. Rebuild saat promosi bisa menghasilkan bit berbeda.

| Artefak | Fungsi |
|---|---|
| **SBOM** | Daftar komponen |
| **Provenance** | Siapa, dari apa, bagaimana artefak dibuat |
| **Signature** | Mengikat artefak dengan identitas penanda tangan |
| **Vulnerability scan** | Kerentanan yang diketahui pada waktu pemindaian |

Tag commit lebih baik daripada `latest`, dan digest lebih kuat daripada tag commit.

## 10.7 Promosi, deploy, dan rollback

**Promosi** adalah perubahan status kepercayaan, bukan pembangunan ulang. Deploy memakai digest dan mencatat lingkungan, waktu, identitas, dan konfigurasi. Strategi rolling, blue-green, atau canary punya definisi sukses terukur: readiness, error rate, latensi, security regression, stabilitas log. **Rollback** menjadi rumit bila ada migrasi database, karena skema tidak selalu dapat dibalik; sering forward-fix lebih aman.

> Kunci mengingat: **build sekali, pindai, tandatangani, promosikan digest yang sama**.
