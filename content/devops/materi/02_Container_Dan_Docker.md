# 2. Konsep Container dan Docker

## 2.1 Container bukan mesin virtual

Container adalah **proses biasa di host** yang diberi pandangan resource berbeda lewat *namespace*, dibatasi lewat *cgroup*, dan dikurangi hak istimewanya lewat mekanisme keamanan kernel. Ia **tidak punya kernel sendiri**.

| Aspek | Virtual machine | Container |
|---|---|---|
| Kernel | Satu per VM | Dibagi dengan host |
| Isolasi | Kuat (batas hypervisor) | Lebih lemah (kernel yang sama) |
| Ukuran dan start | Berat, lambat | Ringan, cepat |
| Cocok untuk | Isolasi kuat, OS berbeda | Microservices, CI/CD, lingkungan sementara |

## 2.2 Tiga fondasi kernel

| Mekanisme | Fungsi | Contoh |
|---|---|---|
| **Namespace** | Memisahkan *pandangan* | PID (proses), mount (filesystem), network (interface, IP, port), IPC, UTS (hostname), user (UID/GID) |
| **cgroup** | Mengukur dan membatasi *jatah* | `--memory`, `--cpus`, `--pids-limit` |
| **Capabilities, seccomp, AppArmor/SELinux** | Mengurangi *hak* | Memecah privilege root, membatasi system call |

Tanpa limit, satu container bisa menghabiskan memori host. Limit memori terlalu kecil memicu OOM kill, jadi limit harus diuji.

## 2.3 Image, layer, dan OCI

- **Image** adalah template read-only: filesystem plus metadata.
- Hasil build tersusun dari **layer**; tiap layer menyimpan perubahan terhadap layer sebelumnya.
- Saat container dibuat, ditambahkan satu **writable layer** di atas (*copy-on-write*). Layer ini **hilang** bersama container.
- **OCI** (Open Container Initiative) menstandarkan format image dan runtime sehingga alat berbeda saling kompatibel.

## 2.4 Arsitektur Docker

```mermaid
flowchart LR
  CLI[Docker CLI] -->|API| D[Docker daemon]
  D --> R[(Registry)]
  D --> CD[containerd]
  CD --> RC[runc]
  RC --> K[Proses container]
```

Client mengirim perintah ke **daemon**; daemon mendelegasikan lifecycle ke **containerd**, dan **runc** membuat proses sesuai spesifikasi OCI. Pemisahan lapisan ini membantu troubleshooting: gagal bisa di API, daemon, pull image, storage, runtime, atau aplikasinya sendiri.

## 2.5 Dockerfile dan cache

- Urutan instruksi memengaruhi cache: salin manifest dependensi dan pasang dependensi **sebelum** menyalin source yang sering berubah.
- `.dockerignore` menjaga file rahasia dan artefak lokal tidak ikut ke build context.
- **Multi-stage build** memisahkan alat build dari image runtime sehingga lebih kecil dan minim attack surface.
- Hindari tag `latest` untuk deployment yang harus reproducible. Tag bisa berpindah isi; gunakan versi tertentu atau digest.

## 2.6 Keamanan sejak awal

Keamanan Docker dianalisis pada empat wilayah: kemampuan isolasi kernel, attack surface daemon, kelemahan konfigurasi container, dan fitur hardening kernel. Contoh yang sering muncul: user yang masuk ke group `docker` pada praktiknya setara akses root ke host, karena ia bisa menjalankan container yang memasang filesystem host.

> Kunci mengingat: **container = proses terisolasi, bukan komputer virtual**. Isolasinya berguna, tetapi tidak sekuat batas VM.
