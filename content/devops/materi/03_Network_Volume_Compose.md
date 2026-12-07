# 3. Network, Volume, dan Compose

## 3.1 Network sebagai graf keterjangkauan

Dua service saling bicara hanya bila berbagi network dan kebijakan host mengizinkannya. Karena itu network adalah **batas arsitektur**: network frontend menghubungkan reverse proxy dengan aplikasi, network backend menghubungkan aplikasi dengan database. Database tidak perlu ikut network frontend dan biasanya tidak perlu mempublikasikan port.

| Driver | Kegunaan |
|---|---|
| bridge | Beberapa container pada satu host |
| host | Memakai network stack host, tanpa isolasi port (opsi publish tak berlaku) |
| none | Tanpa jaringan |
| overlay | Lintas node (Swarm) |
| macvlan / ipvlan | Dekat dengan jaringan fisik |

**User-defined bridge** lebih baik daripada default bridge: ada DNS otomatis berdasarkan nama container atau service, dan isolasinya lebih jelas. Aplikasi memakai `db:5432`, bukan alamat IP, karena IP berubah saat container dibuat ulang. Nama service membantu *discovery*, bukan *autentikasi*.

## 3.2 Port publishing

`-p 8080:80` berarti port **8080 host** diteruskan ke port **80 container**. Komunikasi antar-service memakai port container, bukan port host. Tanpa alamat host, port terikat ke semua interface, sehingga layanan bisa terbuka ke jaringan luar. Untuk akses lokal saja, ikat ke loopback: `127.0.0.1:8080:80`.

## 3.3 Volume, bind mount, tmpfs

| Jenis | Lokasi | Cocok untuk | Catatan |
|---|---|---|---|
| **Volume** | Dikelola Docker | Data persisten (database) | Direkomendasikan, mudah di-backup |
| **Bind mount** | Path host tertentu | Source code saat development | Membuka akses ke filesystem host |
| **tmpfs** | Memori host | Data sementara, cache | Hilang saat container berhenti |

Container idealnya **replaceable**: bisa dihentikan dan dibuat ulang tanpa kehilangan state bisnis. Writable layer hanya untuk file sementara.

## 3.4 Compose

Compose menyatakan aplikasi multi-container dalam satu berkas YAML: `services`, lalu resource top-level `networks`, `volumes`, `configs`, `secrets`. Field `version` pada berkas modern tidak lagi menentukan kemampuan.

| Perintah | Efek |
|---|---|
| `docker compose up -d` | Membuat dan menjalankan stack |
| `docker compose ps`, `logs` | Memeriksa status dan log |
| `docker compose stop` / `start` | Menghentikan dan memulai tanpa menghapus |
| `docker compose down` | Menghapus container dan network, **volume tetap** |
| `docker compose down -v` | Menghapus juga volume, **data hilang** |

## 3.5 Dependency dan readiness

`depends_on` hanya mengatur **urutan pembuatan**. Service yang sudah berjalan belum tentu siap. Dengan `condition: service_healthy`, Compose menunggu healthcheck dependency lulus. Healthcheck harus menguji fungsi bermakna, ringan, dengan timeout dan retries yang wajar. Aplikasi tetap perlu retry dengan backoff karena dependency bisa gagal lagi setelah startup.

- **Liveness**: apakah proses perlu di-restart?
- **Readiness**: apakah service siap menerima trafik?

## 3.6 Konfigurasi dan secret

Environment variable memisahkan konfigurasi dari image, tetapi bisa terlihat lewat `inspect`, environment proses, log, atau crash report. Berkas `.env` adalah sumber interpolasi Compose, bukan tempat aman untuk kredensial. Untuk data sensitif gunakan **secrets**, yang dipasang sebagai berkas di `/run/secrets` hanya pada service yang membutuhkan.

## 3.7 Baseline stack yang sehat

Satu pintu masuk saja, network terpisah, mount read-only, filesystem read-only bila memungkinkan, user non-root, capability minimum, healthcheck, resource limit, logging, dan secret per service. Uji pada konfigurasi yang sudah di-resolve (`docker compose config`), bukan pada potongan YAML.

> Compose cocok untuk development, uji, lab, dan deployment satu host. Compose bukan orkestrator produksi multi-host.
