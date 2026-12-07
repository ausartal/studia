# 05. Deploy Studia ke VPS (studia.scripta.web.id)

Ringkasan keadaan server, dari pemeriksaan sebelumnya.

| Hal | Keadaan |
|---|---|
| Sistem | Arch Linux di rumah, diakses lewat Cloudflare Tunnel (`cloudflared`, hostname dikelola dari dashboard) |
| SSH | `ssh arch-vps-public` (alias di `~/.ssh/config`, melewati Cloudflare Access). Hanya dari PC Windows pengguna |
| Web | Caddy di `127.0.0.1:80`, `auto_https off`, satu blok `http://:80` dengan pencocok host (`vps`, `oracle`, `9router`, `belajar`) dan snippet `admin_auth` |
| Akar situs statis | Di bawah `/srv/<nama>` (Caddy), dan `/data/sites/<nama>` untuk yang ditulis `admin` |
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
ssh arch-vps-public "mkdir -p /srv/studia && cd /srv/studia && tar -xzf /tmp/studia.tar.gz && rm /tmp/studia.tar.gz"
```

Jika `/srv/studia` tidak bisa ditulis `admin`, gunakan `/data/sites/studia` seperti situs statis lain dan sesuaikan `root` di Caddy. Cek dulu dengan `ssh arch-vps-public "ls -ld /srv /data/sites"`.

## 3. Caddy (butuh root, dijalankan pengguna)

Tambahkan di dalam blok `http://:80`, sejajar dengan blok `belajar` yang sudah ada. Ganti `belajar` dengan `studia` atau tambahkan blok baru:

```caddy
@studia host studia.scripta.web.id
handle @studia {
    root * /srv/studia
    encode zstd gzip
    header {
        X-Content-Type-Options nosniff
        Referrer-Policy strict-origin-when-cross-origin
    }
    @assets path /assets/*
    header @assets Cache-Control "public, max-age=31536000, immutable"
    try_files {path} /index.html
    file_server
}
```

`try_files {path} /index.html` diperlukan karena Studia memakai rute path asli. Berkas di `/assets/*` bernama berhash dari Vite sehingga aman di-cache lama; `index.html` tidak boleh di-cache lama (jangan beri header cache di sana).

Skrip root (unggah ke server, pengguna menjalankannya, lalu dihapus):

```bash
#!/bin/bash
set -e
cp /etc/caddy/Caddyfile /etc/caddy/Caddyfile.bak-studia
# sisipkan blok studia di Caddyfile (edit manual atau dengan perintah yang disiapkan)
caddy validate --config /etc/caddy/Caddyfile
systemctl reload caddy
```

Jalankan dari PowerShell Windows:

```powershell
ssh -t arch-vps-public "sudo bash /tmp/pasang-studia.sh"
```

Bila snippet `admin_auth` dipakai di blok host lain, **jangan** dipasang di blok `studia` karena situs ini publik.

## 4. Cloudflare (hanya pengguna yang bisa)

Di dashboard Zero Trust > Networks > Tunnels > tunnel yang dipakai > Public Hostname > Add:

| Kolom | Isi |
|---|---|
| Subdomain | `studia` |
| Domain | `scripta.web.id` |
| Service | `HTTP` dan `localhost:80` (sama seperti hostname lain di tunnel itu) |

Ini otomatis membuat rekaman CNAME. Jangan pasang aplikasi Cloudflare Access di hostname ini bila ingin publik.

## 5. Verifikasi

```powershell
curl.exe -sI https://studia.scripta.web.id/
curl.exe -sI https://studia.scripta.web.id/clean-code/materi/bloaters
```

Harapan: `200` untuk keduanya (yang kedua membuktikan fallback SPA bekerja). Buka di browser dan pastikan pop-up SCRIPTA muncul sekali per sesi, lalu uji satu latihan dan muat ulang untuk memeriksa progres tersimpan.

## 6. Pembersihan

Setelah Studia live: hapus `/srv/belajar`, `/home/admin/belajar-cleancode`, `/home/admin/pasang-belajar.sh`, dan blok `belajar` di Caddyfile. Hapus juga skrip `pasang-studia.sh` yang dipakai tadi. Jangan menaruh sandi, token, atau kunci di berkas yang diunggah.
