# K1 - Janji Temu Klinik Gigi

Kategori latihan: **Bloaters**

## Skenario

Sebuah klinik gigi punya program untuk membuat janji temu pasien. Pasien memilih dokter, jam, dan tindakan (pembersihan, tambal, cabut gigi). Pasien yang punya asuransi mendapat potongan harga. Sistem juga mencatat status janji temu, menghitung rekap harian, dan menyimpan email pemberitahuan.

## Berkas awal (folder `orig/`)

| Berkas | Jumlah baris |
|---|---|
| `Appointment.java` | 27 |
| `AppointmentRepository.java` | 23 |
| `AppointmentService.java` | 99 |
| `Main.java` | 29 |
| `Patient.java` | 18 |

## Tugas

1. Baca seluruh kode di `orig/`. Jalankan program dan simpan outputnya.
2. Untuk setiap code smell pada daftar di bawah, jawab tiga pertanyaan:
   - **Di bagian mana** Anda menemukan code smell ini? (nama file dan nomor baris)
   - **Mengapa** bagian tersebut termasuk code smell ini? (sertakan cuplikan kode dan dampaknya)
   - **Bagaimana** Anda memperbaikinya? (teknik refactoring, langkah berurutan, bagian lain yang ikut berubah)
3. Lakukan refactoring pada kode. Output program **harus sama persis** dengan output awal.
4. Buat class diagram (Mermaid atau gambar) yang sesuai dengan kode hasil refactoring.
5. Kumpulkan folder `src` akhir (ZIP) dan gambar class diagram.

## Code smell yang dicari

1. Large Class
2. Long Method
3. Primitive Obsession
4. Long Parameter List
5. Data Clumps

## Output yang harus tetap sama

```
OK: AP-1 Rp105000
GAGAL: email tidak valid
GAGAL: jadwal dokter bentrok
OK: AP-2 Rp400000
GAGAL: telepon tidak valid
AP-1 | Rina, Jl. Melati 5, Surabaya 60111
AP-2 | Tono, Jl. Anggrek 1, Gresik 61100
Terjadwal: 0, Selesai: 1, Batal: 1, Pendapatan: Rp105000
Email ke rina@mail.com: janji temu AP-1 pada 2026-12-10 09:00
Email ke tono@mail.com: janji temu AP-2 pada 2026-12-10 10:30
Email ke tono@mail.com: janji temu AP-2 dibatalkan
```

## Cara menjalankan (PowerShell)

```powershell
mkdir cls
javac -d cls orig/*.java
java -cp cls Main
```

Setelah refactoring, kompilasi folder hasil akhir dengan cara yang sama lalu bandingkan:

```powershell
java -cp cls_baru Main > after.txt
fc before.txt after.txt
```

## Format jawaban untuk tiap smell

```
Nama smell

1. Di bagian mana: (file, method, baris, temuan pendukung)
2. Mengapa: (cuplikan kode, penjelasan, dampak, prinsip yang dilanggar)
3. Perbaikan: (teknik, langkah 1..n, bagian lain yang ikut berubah)
```

Waktu latihan yang disarankan: 45-60 menit per kasus. Kerjakan dulu tanpa melihat `kunci.md`.
