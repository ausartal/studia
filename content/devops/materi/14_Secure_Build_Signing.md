# 14. Secure Build, Signing, dan Provenance

## 14.1 Build sebagai batas kepercayaan

Build mengubah source, dependensi, konfigurasi, toolchain, dan lingkungan menjadi artefak. Karena builder boleh membaca input, mengunduh komponen, menjalankan skrip, dan menulis output, ia adalah **batas kepercayaan kritis**. Source yang benar tetap bisa menghasilkan artefak yang salah bila builder, cache, atau dependensi dimanipulasi.

## 14.2 Tag, descriptor, digest

| Pengenal | Sifat |
|---|---|
| **Tag** | Penunjuk yang **dapat berpindah** isi |
| **Digest** | Hash konten; berubah satu byte, berubah pula digest. Content-addressable |
| **Descriptor** (OCI) | Menunjuk konten dengan media type, size, dan digest |

`repository:tag` **tidak cukup** sebagai jangkar signature, SBOM, dan hasil scan. Semua evidence harus menunjuk **digest**. Memakai base image berdasarkan digest tetap butuh proses pembaruan agar tidak membusuk.

## 14.3 Builder, isolasi, cache, secret

- Runner permanen bisa menyimpan kredensial atau state dari build sebelumnya. Runner **ephemeral** mengurangi persistensi, tetapi tidak otomatis aman.
- **BuildKit secret mount** menyediakan secret hanya selama langkah build dan tidak tertulis di layer, tidak seperti `ARG` atau `ENV`. Risiko tersisa: perintah build yang membocorkan secret ke output atau jaringan.
- **Multi-stage** dengan pin digest dan user non-root mengurangi attack surface.

Istilah yang sering tertukar:

| Istilah | Arti |
|---|---|
| **Hermeticity** | Build tertutup dari jaringan dan input tak terdeklarasi |
| **Repeatability** | Build berulang berhasil dengan hasil serupa |
| **Reproducibility** | Input sama menghasilkan keluaran identik bit-demi-bit |
| **Traceability** | Artefak dapat ditelusuri ke source dan proses |

## 14.4 SLSA dan provenance

**SLSA** (Supply-chain Levels for Software Artifacts) adalah kerangka bertahap untuk jaminan rantai pasok. **Provenance** adalah informasi yang dapat diverifikasi tentang **subjek artefak, bahan, builder, dan proses**. Provenance memungkinkan konsumen memeriksa bahwa artefak dibangun oleh builder yang diharapkan dari source yang diharapkan.

Provenance dibawa sebagai **attestation** (pernyataan bertanda tangan, format in-toto). Pada in-toto Statement periksa bahwa `subject` (digest) memang artefak yang dimaksud, dan `predicateType` sesuai.

## 14.5 Signature dan kebijakan verifikasi

**Cosign** (Sigstore) menandatangani image dan artefak OCI, dengan pasangan kunci atau alur **keyless**.

| Alur | Dasar kepercayaan |
|---|---|
| Key pair | Perlindungan private key dan distribusi public key yang benar |
| Keyless | Sertifikat berumur pendek yang mengikat identitas (OIDC) ke kunci sementara, dicatat di log transparansi |

**Signature valid belum membuktikan** bahwa penanda tangan berhak atau artefak aman. Kebijakan verifikasi harus menyatakan **identitas yang diizinkan**, issuer, dan subjek digest.

## 14.6 Evidence rilis

Docker **Buildx** dapat menghasilkan attestation SBOM dan provenance saat build. Perhatikan: attestation bisa **hilang** bila image dimuat ke image store lokal klasik, karena ia disimpan sebagai bagian manifest di registry.

| Artefak | Menjawab |
|---|---|
| Signature | Siapa yang menyetujui digest ini? |
| Attestation | Pernyataan apa yang dibuat tentang digest ini? |
| Provenance | Bagaimana artefak ini dibuat? |
| SBOM | Apa isinya? |
| Vulnerability report | Apa yang rentan pada waktu pemindaian? |

**Trivy** bukan SBOM; SBOM bukan scanner. Bedakan perubahan artefak dari perubahan intelijen kerentanan.

## 14.7 Pengujian negatif

Gate baru terbukti bila **menolak** bukti yang salah: kunci salah, digest tidak cocok, signature hilang, identitas penanda tangan tak diizinkan. Uji positif dan negatif harus dipasangkan.

> Kunci mengingat: **digest sebagai jangkar, signature sebagai persetujuan, provenance sebagai riwayat, kebijakan sebagai penentu**.
