# 1. Fondasi DevOps dan DevSecOps

## 1.1 Dari waterfall ke DevOps

Cara tim mengirim perangkat lunak berubah seiring umpan baliknya makin cepat.

| Pendekatan | Unit perubahan | Umpan balik | Risiko utama |
|---|---|---|---|
| Waterfall | Rilis besar, tahap berurutan | Terlambat | Asumsi awal mahal dikoreksi |
| Agile | Increment per sprint | Tiap iterasi | Rilis tetap jadi antrean operasi |
| DevOps | Perubahan kecil dan sering | Pipeline dan telemetri | Salah konfigurasi menyebar cepat |
| DevSecOps | Perubahan kecil dengan bukti | Risiko sejak desain sampai runtime | Gate yang buruk memicu bypass |

DevOps **bukan sekadar pipeline CI/CD**. DevOps adalah sistem sosio-teknis: hasil kirim dibentuk oleh manusia, proses, arsitektur, alat, dan kebijakan sekaligus. Alat bagus tidak menolong bila developer dinilai dari jumlah fitur sementara operator dinilai dari ketiadaan perubahan, karena tujuan mereka bertabrakan.

Siklus DevOps berbentuk tak berujung: **plan, code, build, test, release, deploy, operate, monitor**, lalu kembali ke plan. Produksi bukan garis akhir, melainkan sumber umpan balik berikutnya.

## 1.2 Dari DevOps ke DevSecOps

Bila pipeline bisa merilis puluhan perubahan sehari, audit keamanan manual di akhir proyek tidak akan terkejar. DevSecOps membawa kontrol keamanan ke setiap tahap yang sama.

| Tahap | Kontrol keamanan |
|---|---|
| Plan | Threat modeling, security requirement |
| Code | Secure coding, secret scanning |
| Build | SAST, SCA, SBOM |
| Test | DAST, security regression |
| Release | Signature, provenance |
| Deploy | Policy check |
| Operate dan monitor | Deteksi runtime, respons insiden |

Dua arah yang perlu dibedakan:

- **Shift-left**: memindahkan pemeriksaan ke tahap awal agar murah dikoreksi (threat model, SAST, SCA).
- **Shift-right**: tetap memeriksa saat sistem berjalan (DAST, policy-as-code, runtime security).

> Kunci mengingat: keamanan bukan tahap kesembilan yang ditempel di ujung, melainkan **kriteria di setiap tahap**.

## 1.3 Kerangka acuan

| Kerangka | Isi singkat |
|---|---|
| **NIST SSDF** (SP 800-218) | Empat kelompok praktik: **PO** Prepare the Organization, **PS** Protect the Software, **PW** Produce Well-Secured Software, **RV** Respond to Vulnerabilities |
| **OWASP** | Panduan DevSecOps, ASVS, WSTG, API Security Top 10 |
| **SLSA** | Tingkat jaminan rantai pasok, terutama provenance build |

Pemetaan ke bab: PO (peran, baseline, threat model), PS (proteksi source, secret, registry, signature), PW (secure coding, SAST, SCA, DAST, hardening), RV (triage, rotasi, deteksi runtime, respons insiden).

## 1.4 Kematangan dan evidence

Adopsi DevSecOps berjalan bertahap: selaraskan strategi, nilai kematangan saat ini, rancang kondisi sasaran, susun roadmap, implementasikan, lalu ukur. Tim bisa punya scanner modern namun tetap berkematangan rendah bila temuannya tak punya pemilik, pipeline sering dilewati, atau insiden tidak melahirkan perbaikan sistemik.

Tiga istilah yang dipakai sepanjang mata kuliah:

- **Security gate**: keputusan kebijakan yang mengubah hasil uji menjadi tindakan (lulus, gagal, perlu persetujuan, atau diterima sementara).
- **Waiver / exception**: pengecualian terdokumentasi, **berbatas waktu**, punya pemilik risiko.
- **Evidence**: bukti yang dapat diaudit. Klaim "kontrol sudah ada" baru berarti setelah ada bukti kontrol itu benar-benar bekerja.

```mermaid
flowchart LR
  P[Plan] --> C[Code] --> B[Build] --> T[Test] --> R[Release] --> D[Deploy] --> O[Operate] --> M[Monitor]
  M --> P
```

> Jebakan ujian: menyebut DevSecOps sebagai "DevOps ditambah scanner". Intinya pembagian tanggung jawab keputusan keamanan kepada pihak yang punya konteks, ditopang kebijakan, platform, dan bukti.
