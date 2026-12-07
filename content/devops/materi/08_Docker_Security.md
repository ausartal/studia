# 8. Docker Security: Hardening, Secret, Trivy, dan Registry

## 8.1 Model ancaman

Keamanan container mencakup image, registry, engine/orkestrator, konfigurasi runtime, kernel host, network, storage, dan pipeline pembuat artefak. NIST SP 800-190 mengelompokkan risiko pada **image, registry, orchestrator, container, dan host**. Memindai image hanya menangani satu bagian attack surface.

Prinsipnya **defense in depth**: kontrol di build, registry, deployment, dan runtime saling menutup celah. Image non-root masih butuh kebijakan network; image bersih CVE masih bisa punya autentikasi lemah.

## 8.2 Hardening runtime

| Kontrol | Fungsi |
|---|---|
| `USER` non-root | Mengurangi dampak eksploitasi aplikasi |
| Rootless mode / user namespace | Root di container bukan root di host |
| `--cap-drop ALL` lalu tambah seperlunya | Mengurangi capabilities Linux |
| `no-new-privileges` | Mencegah proses memperoleh privilege baru |
| `--read-only` + tmpfs terbatas | Mengurangi persistensi penyerang |
| seccomp, AppArmor/SELinux | Membatasi system call dan akses |
| `--memory`, `--cpus`, `--pids-limit` | Mencegah resource abuse |

UID bukan nol saja tidak cukup. Dan **jangan** memberi `--privileged` atau memasang **Docker socket** ke container: akses socket setara akses administratif ke host Docker.

## 8.3 Keamanan image dan build

- Base image kecil mengurangi paket, tetapi **asal-usul dan pemeliharaan** lebih penting dari ukuran.
- Tag bisa berubah; **digest** mengidentifikasi konten tertentu.
- **Multi-stage build** memisahkan compiler dan alat build dari runtime.
- `.dockerignore` mencegah file sensitif masuk build context.
- Secret saat build memakai **secret mount**, bukan `ARG` atau `ENV` yang terekam di layer.

**Trivy** memindai image untuk CVE dan misconfiguration, dan dapat menggagalkan pipeline bila ada temuan `HIGH` atau `CRITICAL`. Hasil scan hanyalah titik awal: tentukan apakah CVE terjangkau, ada perbaikannya, dan bagaimana eksposurnya.

## 8.4 Secret dan siklus hidupnya

Secret (password, token, private key) tidak disimpan di repository, Dockerfile, layer image, atau log.

| Mekanisme | Catatan |
|---|---|
| Environment variable | Mudah, tetapi terlihat di `inspect`, dump, dan diagnostik |
| Compose secrets | Dipasang sebagai berkas di `/run/secrets` |
| Secret manager | Produksi: kontrol akses, audit, rotasi, masa berlaku |

**Rotasi** bukan sekadar mengganti nilai: harus menyentuh semua konsumen dan membuktikan nilai lama tidak lagi bekerja.

## 8.5 Private registry

Registry privat tidak otomatis tepercaya. Perlu autentikasi, otorisasi per repository, TLS, retensi, backup, dan audit, dengan push/pull berhak minimum. Image dipromosikan antar-environment dengan **digest yang sama** agar yang diuji identik dengan yang dideploy. Scanning di registry mendeteksi advisori baru sesudah build, tetapi tetap butuh bukti **provenance**.

## 8.6 Baseline, drift, dan Docker Bench

Konfigurasi aman bisa **drift** saat operator menambah port, mount, atau privilege demi solusi sementara. Nyatakan baseline sebagai policy-as-code dan evaluasi pada konfigurasi efektif sebelum deploy. **Docker Bench for Security** adalah audit baseline host. Exception sah punya **owner, alasan, scope, dan tanggal kedaluwarsa**. Re-scan berkala karena advisori baru terbit setelah rilis.

Kriteria lulus harus mengukur konfigurasi efektif: UID proses, capabilities, filesystem, mount, port, dan limit.

> Kunci mengingat: non-root, drop capabilities, read-only, limit, tanpa socket, tanpa secret di layer, digest bukan tag.
