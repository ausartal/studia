# 6. Centralized Logging dengan Fluent Bit

## 6.1 Mengapa log harus dipusatkan

Container cepat dibuat dan dihapus. Bila log hanya tersimpan lokal, log ikut hilang bersama container, sehingga debugging dan audit sulit. **Centralized logging** memindahkan log ke satu tempat yang dapat dicari, dianalisis, dan diaudit lintas service.

Proses dalam container idealnya menulis log ke **stdout dan stderr**; platform yang mengumpulkannya. Docker logging driver `fluentd` mengirim log itu ke **Fluent Bit**, lalu plugin output menyimpannya, misalnya ke PostgreSQL.

## 6.2 Struktur event

**Structured logging** memakai field yang konsisten: timestamp, severity, service, environment, event type, request ID, trace ID, principal, status, duration, outcome. JSON mudah diparse, tetapi JSON valid belum menjamin semantik konsisten: nama field, satuan durasi, zona waktu, dan kategori error harus distandardisasi.

- Timestamp pakai **UTC** dan format tak ambigu; sinkronkan jam host.
- **Correlation ID** menghubungkan satu transaksi lintas proxy, API, database, dan proses asinkron.
- Jangan mencatat secret, token, atau data pribadi berlebihan.

## 6.3 Pipeline Fluent Bit

```mermaid
flowchart LR
  I[Input] --> P[Parser] --> F[Filter] --> B[Buffer] --> O[Output]
```

| Tahap | Tugas |
|---|---|
| Input | Menentukan sumber record |
| Parser | Mengubah teks menjadi field |
| Filter | Menambah, menghapus, atau mengubah field (misal metadata container) |
| Buffer | Menahan data sementara |
| Output | Mengirim ke PostgreSQL atau sistem lain |

Kegagalan parsing tidak boleh diam-diam menghasilkan data tanpa struktur. Record gagal perlu diberi tag, dikirim ke tujuan khusus (*dead-letter*), atau dihitung sebagai metric.

## 6.4 PostgreSQL sebagai backend lab

PostgreSQL bagus untuk belajar schema, query, indeks, retensi, dan akses terkontrol. Log disimpan dalam kolom **JSONB** agar field fleksibel dapat di-query. Praktik yang baik: tipe timestamp jelas, indeks pada waktu, service, severity, dan correlation ID, serta credential penulis dipisah dari credential analis.

Namun database relasional **bukan selalu pilihan terbaik** untuk log berskala besar: ingest kontinu, retensi panjang, dan pencarian teks berat bisa membutuhkan sistem khusus.

**Retensi** harus kebijakan eksplisit: menyimpan semua tanpa batas menambah biaya dan risiko privasi, menghapus terlalu cepat menghilangkan bahan investigasi.

## 6.5 Reliability dan backpressure

**Backpressure** terjadi saat output lebih lambat daripada input.

| Buffer | Kelebihan | Kekurangan |
|---|---|---|
| Memori | Cepat | Hilang saat proses berhenti |
| Disk | Lebih tahan | Bisa memenuhi filesystem |

Dokumentasikan kapasitas buffer, retry, timeout, dan perilaku drop. Pantau metric collector: record masuk, gagal parse, retry, dropped, pemakaian buffer, latensi output. Menemukan satu baris log di database belum membuktikan pipeline sehat; uji event normal, error, data malformed, dan kegagalan backend.

## 6.6 Log sebagai evidence

Log punya pemilik dan kontrak data. Tim aplikasi menentukan makna event, platform menjaga pengiriman, keamanan menetapkan event yang dibutuhkan untuk deteksi. Perubahan schema log bisa merusak parser, dashboard, atau alert, jadi diuji seperti perubahan API. Log harus menjawab **siapa melakukan apa, pada resource apa, kapan, dari konteks apa, dengan hasil apa**. Akses analis dibuat read-only dan query administratif diaudit.

> Log untuk observability mengejar kemudahan diagnosis; log untuk forensik menuntut keutuhan, urutan waktu, dan bukti tak berubah.
