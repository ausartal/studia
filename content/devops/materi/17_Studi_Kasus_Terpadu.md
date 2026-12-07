# 17. Studi Kasus Terpadu: Platform Web yang Aman dan Teramati

## 17.1 Rancangan platform

Bab ini menyatukan seluruh materi menjadi satu platform web sederhana. Tujuannya menunjukkan **keterhubungan** antar-komponen, bukan sistem produksi penuh.

| Lapisan | Komponen | Fungsi |
|---|---|---|
| Edge | Nginx reverse proxy | Routing HTTP/HTTPS ke aplikasi internal |
| Application | Flask API | Logika bisnis dan endpoint health |
| Data | PostgreSQL | Penyimpanan data aplikasi |
| Identity | Keycloak | Login OIDC, SSO, role |
| Logging | Fluent Bit + PostgreSQL | Pengumpulan dan pencarian log |
| Metrics | Prometheus + Grafana | Monitoring resource dan dashboard |
| Security | Trivy + hardening runtime | Scanning dan pembatasan privilege |
| Delivery | Gitea + Drone CI + Registry | Build, uji, scan, push, deploy |

```mermaid
flowchart LR
  U[Pengguna] --> N[Nginx]
  N --> A[Flask API]
  A --> D[(PostgreSQL)]
  A --> K[Keycloak]
  A -.log.-> F[Fluent Bit]
  P[Prometheus] -.scrape.-> A
  G[Gitea] --> C[Drone CI] --> R[(Registry)] --> A
```

## 17.2 Keamanan karena keterhubungan

Keamanan tidak muncul karena tiap alat hijau sendiri-sendiri. Ia muncul karena **requirement, identitas artefak, konfigurasi deployment, hasil uji, telemetri, dan keputusan risiko dapat dihubungkan**. Tantangannya memastikan keluaran satu tahap menjadi input yang dipercaya pada tahap berikutnya. Daftar alat yang panjang tidak otomatis meningkatkan kematangan.

## 17.3 Trust boundary dan defense-in-depth

Batas yang ada: developer ke repository; repository ke runner; runner ke registry; control plane ke host; reverse proxy ke aplikasi; aplikasi ke database dan IdP; collector ke backend observability. Tiap batas butuh autentikasi, otorisasi, proteksi transport, hak minimum, dan log.

| Jenis kontrol | Contoh pada platform |
|---|---|
| **Preventif** | Non-root, read-only, network terpisah, protected branch, policy gate |
| **Detektif** | Log terpusat, metrik dan alert, Falco, scan berkala |
| **Responsif** | Runbook, containment, preservasi evidence |
| **Korektif** | Rotasi secret, patch, rollback, regression test |

## 17.4 Security gate end-to-end

Setiap gate menyatakan **input, versi tool, policy, ambang, kondisi PASS/FAIL, pemilik, evidence, dan jalur exception**.

| Gate | Tahap | Sifat |
|---|---|---|
| Lint, unit test, SAST, secret scan | Awal | Cepat, murah |
| SCA, SBOM | Build | Ikat ke digest |
| Scan image, signature, provenance | Release | Verifikasi identitas dan integritas |
| Policy (Conftest/OPA) | Pre-deploy | Konfigurasi efektif |
| DAST dan regression | Staging | Perilaku nyata |
| Runtime detection | Produksi | Deteksi penyimpangan |

## 17.5 Rantai pasok, identitas, dan secret

- **SBOM** mencatat komponen tetapi tidak membuktikan proses build atau keamanan komponen. **Provenance** menjelaskan subjek, bahan, builder, dan proses. **Signature** mengikat artefak dengan identitas.
- Pisahkan identitas manusia, service account, runner, dan workload. Token berumur panjang dengan scope luas memperbesar blast radius; pilih credential berumur pendek atau OIDC workload identity.
- Secret tidak disimpan di repository, image, log, atau artefak pipeline; kelola penerbitan, penyimpanan, penggunaan, rotasi, dan pencabutan.

## 17.6 Observability dan respons

Gate pra-deploy bekerja pada artefak; runtime menunjukkan perilaku aktual. Metrik memantau availability, latensi, error, saturasi; log menyediakan event dan audit; Falco mendeteksi perilaku seperti shell interaktif atau perubahan berkas sensitif. **Healthcheck sukses belum cukup** menyatakan rilis aman. Platform tetap diasumsikan dapat mengalami insiden, jadi siapkan kontak, severity, preservasi evidence, containment, eradication, recovery, dan post-incident review.

## 17.7 Kriteria keberhasilan

Proyek berhasil bila:

1. Deployment dapat **direproduksi**.
2. Artefak dapat **ditelusuri ke source** (digest, SBOM, provenance).
3. Gate punya **bukti**.
4. Akses mengikuti **least privilege**.
5. Service memenuhi fungsi dan telemetri mendukung diagnosis.
6. **Recovery sudah diuji**.
7. **Residual risk** dinyatakan terbuka.

> Pertanyaan penutup: bagaimana membuktikan bahwa artefak yang diuji **sama** dengan artefak yang dideploy? Jawabannya digest yang sama sepanjang pipeline, dengan bukti di tiap tahap.
