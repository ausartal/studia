# 13. SCA, SBOM, dan Tata Kelola Dependensi

## 13.1 Dependensi adalah bagian produk

Perangkat lunak modern tersusun dari kode sendiri, komponen open source, paket komersial, base image, library OS, runtime, dan alat build.

| Jenis | Arti |
|---|---|
| **Direct** | Dinyatakan langsung oleh proyek |
| **Transitive** | Ditarik oleh dependensi lain |
| **Build / development** | Dipakai saat membangun, belum tentu ada di produk |
| **Bundled / OS** | Ikut terkemas, atau berasal dari paket sistem operasi |

Perbedaan istilah:

| Istilah | Apa itu |
|---|---|
| **Manifest** | Dependensi yang diminta (rentang versi) |
| **Lockfile** | Versi persis yang di-resolve |
| **SCA** | **Aktivitas**: menemukan komponen, versi, kerentanan, lisensi |
| **SBOM** | **Artefak**: daftar komponen yang dihasilkan |
| **VEX** | Pernyataan status kerentanan pada produk tertentu |

Manifest, lockfile, SBOM dari source, dan SBOM dari image bisa berbeda karena image membawa paket OS dan hasil resolve yang lain.

## 13.2 Identitas komponen

Nama dan versi saja sering ambigu antar-ecosystem. **Package URL (purl)** menyeragamkan identitas dengan type, namespace, name, version, qualifier, dan subpath, misalnya `pkg:pypi/flask@3.0.0`. Komponen juga dapat diikat dengan **hash**, supplier, dan relasi dependensi.

Untuk artefak, **tag container tidak cukup** mengikat SBOM; pakai **digest**.

## 13.3 CycloneDX dan SPDX

Dua standar terbuka untuk SBOM dengan model berbeda.

| | CycloneDX | SPDX |
|---|---|---|
| Fokus | Modular; komponen, service, dependensi, kerentanan, VEX | Spesifikasi kuat untuk lisensi dan kepatuhan |
| Ciri | Cocok untuk keamanan | Standar ISO |

Tidak ada yang otomatis "lebih benar"; bandingkan hasil dan pahami cakupannya.

## 13.4 Kualitas SBOM

JSON yang valid belum menjamin kualitas. Nilai SBOM dengan:

- **Completeness**: komponen dan relasi relevan tercakup.
- **Correctness**: nama, versi, identifier, hash, relasi tepat.
- **Timeliness**: dekat dengan build atau rilis.
- **Consistency**: format dan identifier seragam.
- **Traceability**: terikat ke artefak (digest) dan build.

Pastikan **cakupan target** jelas: source, image, atau keduanya.

## 13.5 Pencocokan kerentanan, prioritas, dan VEX

Scanner mencocokkan komponen dengan advisory. Kesalahan terjadi karena identifier tidak lengkap, fork memakai versi upstream, **backport** perbaikan tak mengubah versi, atau distribusi tak dikenali.

Konsep prioritas yang **tidak sama**:

| Konsep | Mengukur |
|---|---|
| **CVSS** | Keparahan teknis |
| **EPSS** | Probabilitas dieksploitasi |
| **KEV** | Daftar yang sudah dieksploitasi aktif |
| **Reachability** | Apakah kode rentan terjangkau |
| **Business context** | Dampak pada aset bernilai |

**VEX** menyatakan status: `affected`, `not_affected`, `fixed`, `under_investigation`. Status `not_affected` hanya layak bila ada bukti (misal fungsi rentan tidak dipanggil, atau komponen tidak ikut terkemas).

## 13.6 Lisensi

Pemindaian lisensi membantu mengenali kewajiban dan potensi konflik, tetapi bukan nasihat hukum. **Declared** berasal dari metadata paket; **concluded** adalah kesimpulan setelah bukti ditinjau. Nilai `NOASSERTION` atau unknown masuk antrean tinjauan; jangan otomatis dianggap aman maupun dilarang.

## 13.7 Siklus hidup dan evidence

Hasilkan SBOM sebagai bagian build yang dapat diulang, validasi, dan ikat ke digest. Hasil scan menyimpan timestamp, versi tool, versi atau waktu database, parameter, exit code, dan scope. Triage menghasilkan status, pemilik, alasan, target perbaikan, exception, atau VEX.

Bedakan **perubahan artefak** dari **perubahan intelijen kerentanan**: SBOM yang sama dapat menghasilkan temuan baru besok karena database diperbarui. Kebijakan: finding memblokir rilis bila terkonfirmasi, terjangkau, dan berdampak tinggi; sisanya masuk remediasi terjadwal.

> Kunci mengingat: SBOM menjawab **apa isinya**, scanner menjawab **apa yang rentan hari ini**, VEX menjawab **apakah benar berdampak**.
