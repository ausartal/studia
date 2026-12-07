# 7. Monitoring: Prometheus, cAdvisor, dan Grafana

## 7.1 Monitoring dan observability

**Monitoring** mengukur keadaan sistem secara berkala dan menjawab *apa yang sedang terjadi* lewat angka time-series. **Log** menjawab *mengapa* lewat event dan pesan detail. **Trace** menunjukkan lintasan satu transaksi terdistribusi. Ketiganya melengkapi; **observability** adalah kemampuan menalar keadaan internal dari keluaran yang tersedia.

## 7.2 Komponen tumpukan

| Komponen | Peran |
|---|---|
| **Prometheus** | Scrape endpoint `/metrics` secara berkala (model **pull**), menyimpan time-series dengan label, menyediakan **PromQL** |
| **Node Exporter** | Metrik host: CPU, memori, disk, network |
| **cAdvisor** | Metrik per container |
| **Grafana** | Visualisasi dan alerting. Tidak menyimpan metrik utama; meng-query data source (Prometheus, PostgreSQL) |

Pada Compose, Prometheus menjangkau target lewat nama service di DNS internal, sehingga endpoint metrik tidak harus dipublikasikan ke host.

## 7.3 Jenis metrik

| Tipe | Sifat | Contoh | Cara membaca |
|---|---|---|---|
| **Counter** | Hanya naik (reset saat restart) | Total request, total error | Dianalisis sebagai `rate()` |
| **Gauge** | Naik dan turun | Memori terpakai, panjang antrean | Nilai saat ini |
| **Histogram** | Bucket observasi | Durasi request | Estimasi quantile, bisa diagregasi |
| **Summary** | Quantile dihitung di client | Durasi request | Tidak bisa diagregasi lintas instance |

Counter tidak dibaca sebagai nilai absolut karena proses bisa restart; itu alasan `rate()` dipakai untuk `node_cpu_seconds_total`.

## 7.4 Golden signals, SLI, SLO

Empat **golden signals**: **latency**, **traffic**, **errors**, **saturation**.

- **SLI** (Service Level Indicator): ukuran, misalnya proporsi request sukses di bawah batas latensi.
- **SLO** (Service Level Objective): target SLI pada periode tertentu.
- Alert yang bermakna menghubungkan gejala dengan risiko terhadap SLO, bukan sekadar ambang resource sesaat. CPU 85 persen satu menit mungkin normal untuk batch job, sementara error rate kecil di endpoint pembayaran bisa kritis.

## 7.5 Scraping dan keamanan

- `up=1` hanya berarti endpoint berhasil dikunjungi, bukan bahwa fungsi bisnis berjalan.
- `scrape_interval` menentukan resolusi dan biaya (storage, jaringan). Interval terlalu kecil membengkakkan keduanya. Timeout harus lebih pendek dari interval.
- Endpoint metrik bisa membocorkan versi, nama host, dan route, jadi batasi aksesnya.

## 7.6 Alerting yang baik

Alert harus **actionable**: penerima paham dampak, urgensi, konteks, dan langkah awal.

- Terlalu sensitif menimbulkan *alert fatigue*; terlalu lambat memperpanjang waktu pemulihan.
- Klausa `for` menahan lonjakan singkat.
- Severity, owner, runbook, dan deduplikasi konsisten.
- Uji dengan injeksi kegagalan aman (hentikan service lab, beri beban terkontrol).

## 7.7 Umpan balik ke DevSecOps

Monitoring menutup loop dari operasi ke pengembangan: temuan latensi, restart, atau saturasi menghasilkan test regresi, penyesuaian limit, optimasi query, dan pembaruan threat model. Beri anotasi rilis pada dashboard agar degradasi akibat trafik bisa dibedakan dari degradasi akibat deployment. Ingat batasnya: interval scrape bisa melewatkan lonjakan singkat dan agregasi bisa menyembunyikan outlier.

> Hubungkan alert dengan log: metrik menunjukkan *kapan dan seberapa*, log menjelaskan *kenapa*.
