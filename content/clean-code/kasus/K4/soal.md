# K4 - Peminjaman Perpustakaan

Kategori latihan: **Couplers**

## Skenario

Sebuah perpustakaan mencatat peminjaman buku oleh anggota. Lama pinjam dan denda keterlambatan bergantung kategori buku. Sistem juga mengirim pengingat jatuh tempo.

## Berkas awal (folder `orig/`)

| Berkas | Jumlah baris |
|---|---|
| `Address.java` | 2 |
| `Book.java` | 2 |
| `Category.java` | 2 |
| `Loan.java` | 18 |
| `LoanDesk.java` | 15 |
| `LoanNotifier.java` | 6 |
| `LoanRepository.java` | 18 |
| `LoanService.java` | 33 |
| `Main.java` | 25 |
| `Member.java` | 2 |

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

1. Feature Envy
2. Inappropriate Intimacy
3. Message Chains
4. Middle Man

## Output yang harus tetap sama

```
Pengingat ke Rina (Surabaya): Laskar Pelangi jatuh tempo 2026-12-08
LN-1 dikembalikan, denda Rp4000
LN-2 dikembalikan, denda Rp0
LN-1 status RETURNED
LN-2 status RETURNED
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
