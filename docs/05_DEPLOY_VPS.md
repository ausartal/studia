# 05. Deploy Studia ke VPS (studia.scripta.web.id)

Ringkasan keadaan server, dari pemeriksaan sebelumnya.

| Hal | Keadaan |
|---|---|
| Sistem | Arch Linux di rumah, diakses lewat Cloudflare Tunnel (`cloudflared`, hostname dikelola dari dashboard) |
| SSH | `ssh arch-vps-public` (alias di `~/.ssh/config`, melewati Cloudflare Access). Hanya dari PC Windows pengguna |
| Web | Caddy di `127.0.0.1:80`, `auto_https off`, satu blok `http://:80` dengan pencocok host (`vps`, `oracle`, `9router`, `belajar`) dan snippet `admin_auth` |
| Akar situs statis | `/data/sites/<nama>`, ditulis oleh `admin` tanpa root. Studia: `/data/sites/studia` |
| Hak akses | `admin` tidak punya sudo tanpa password. Yang butuh root dibuat sebagai skrip kecil yang dijalankan pengguna |

## 1. Build

```powershell
npm ci
npm run build        # hasil di dist/
```

Keluaran `dist/` adalah berkas statis. Tidak ada server aplikasi.

## 2. Unggah (tanpa root)

Dari Git Bash di akar proyek (jalur `C:` perlu `--force-local`):

```bash
tar --force-local -czf "$SCRATCH/studia.tar.gz" -C dist .
scp "$SCRATCH/studia.tar.gz" arch-vps-public:/tmp/studia.tar.gz
ssh arch-vps-public "mkdir -p /data/sites/studia && cd /data/sites/studia && tar -xzf /tmp/studia.tar.gz && rm /tmp/studia.tar.gz"
```

Situs langsung berubah, tidak perlu restart. Berkas lama yang tidak ada di build baru tetap tinggal; nama aset berhash sehingga tidak bentrok.

## 3. Alamat

| Alamat | Perilaku |
|---|---|
| `https://studia.scripta.web.id/` | Beranda |
| `https://studia.scripta.web.id/cleancode` | Mata kuliah Clean Code |
| `https://studia.scripta.web.id/SQA` | Mata kuliah SQA |
| `/clean-code/...`, `/sqa/...`, `/Cleancode/...` | Dialihkan di sisi klien ke bentuk kanonis di atas |
| `https://belajar.scripta.web.id/...` | 301 ke `https://studia.scripta.web.id/cleancode`. Fragmen lama (`#/materi/3`) tetap dibawa peramban lalu dipetakan aplikasi |

Segmen URL kanonis diatur lewat `path` di `src/content/subjects.ts`. Folder `content/<slug>/` dan kunci progres tetap memakai `slug`.

## 4. Caddy (butuh root, dijalankan pengguna)

Satu skrip memasang blok `studia` dan mengganti blok `belajar` menjadi pengalihan. Skrip bersifat idempoten, membuat cadangan `Caddyfile.bak-studia`, memvalidasi sebelum reload, dan mengembalikan berkas bila validasi gagal. Isi blok:

```caddy
@studia host studia.scripta.web.id
handle @studia {
    root * /data/sites/studia
    encode zstd gzip
    header {
        X-Content-Type-Options nosniff
        Referrer-Policy strict-origin-when-cross-origin
    }
    @assets path /assets/*
    header @assets Cache-Control "public, max-age=31536000, immutable"
    @shell not path /assets/*
    header @shell Cache-Control "no-cache"
    try_files @shell {path} /index.html
    file_server
}

@belajar host belajar.scripta.web.id
handle @belajar {
    redir https://studia.scripta.web.id/cleancode 301
}
```

`try_files` hanya berlaku di luar `/assets/*`, jadi aset yang hilang menjawab 404 dan bukan halaman HTML. `index.html` tidak boleh di-cache lama. Jangan pasang `admin_auth` di blok ini karena situs publik.

Jalankan dari PowerShell Windows:

```powershell
ssh -t arch-vps-public "sudo bash /tmp/pasang-studia.sh"
```

Hapus skripnya sesudahnya.

## 5. Cloudflare (hanya pengguna yang bisa)

Zero Trust > Networks > Tunnels > tunnel yang dipakai > Public Hostname > Add:

| Kolom | Isi |
|---|---|
| Subdomain | `studia` |
| Domain | `scripta.web.id` |
| Service | `HTTP` dan `localhost:80` (sama seperti hostname lain di tunnel itu) |

Ini otomatis membuat rekaman CNAME. Jangan pasang aplikasi Cloudflare Access di hostname ini. Hostname `belajar` sudah ada di tunnel dan dibiarkan agar pengalihan tetap jalan.

## 6. Verifikasi

```powershell
curl.exe -sI https://studia.scripta.web.id/
curl.exe -sI https://studia.scripta.web.id/cleancode/materi/bloaters
curl.exe -sI https://belajar.scripta.web.id/
```

Harapan: `200`, `200` (fallback SPA bekerja), dan `301` dengan `location: https://studia.scripta.web.id/cleancode`. Sebelum DNS aktif, uji lewat `curl --resolve studia.scripta.web.id:443:<IP Cloudflare>`.

Catatan: progres belajar disimpan di localStorage per alamat situs. Progres lama di `belajar.scripta.web.id` tidak ikut pindah ke `studia.scripta.web.id`. Pakai Ekspor di halaman Progres sebelum pindah bila perlu.
