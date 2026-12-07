# 2. Automation: Manual dan Automated Testing

**Automation** membahas *bagaimana* proses pengujian dijalankan: oleh usaha manusia langsung, atau dengan bantuan tools/software. Hanya ada dua jenis.

```mermaid
flowchart TD
  A["Automation"] --> M["Manual Testing<br/>manusia menjalankan langkah"]
  A --> O["Automated Testing<br/>tools menjalankan langkah"]
```

## 2.1 Manual Testing

**Manual testing** adalah pengujian yang dilakukan **langsung oleh tester**, tanpa otomatisasi untuk menjalankan test case.

Cara kerja:

1. Tester menentukan skenario pengujian.
2. Tester menjalankan aplikasi.
3. Tester memasukkan input secara manual.
4. Tester mengamati hasilnya.
5. Tester membandingkan **hasil aktual** dengan **hasil yang diharapkan**.

**Contoh (fitur login):**

1. Membuka halaman login.
2. Mengetik username dan password.
3. Menekan tombol Login.
4. Memeriksa apakah masuk ke dashboard.

Semua langkah dilakukan langsung oleh tester.

| Kelebihan | Kekurangan |
|---|---|
| Mudah dilakukan tanpa membuat script | Butuh waktu bila test case banyak |
| Cocok untuk *exploratory testing* | Pengujian berulang melelahkan |
| Tester bisa menilai tampilan dan pengalaman pengguna langsung | Berpotensi *human error* |

## 2.2 Automated / Automation Testing

**Automated testing** adalah pengujian yang dijalankan **secara otomatis dengan bantuan tools atau software testing**.

Cara kerja:

1. Tester menentukan test case.
2. Tester **membuat automation script**.
3. Script dijalankan menggunakan tools.
4. Tools melakukan pengujian secara otomatis.
5. **Hasil pengujian tetap diperiksa tester.**

**Contoh (login dengan Selenium).** Tester membuat script yang otomatis membuka halaman login, mengisi username dan password, menekan Login, lalu memeriksa dashboard tampil.

| Kelebihan | Kekurangan |
|---|---|
| Hemat waktu untuk pengujian berulang | Butuh waktu untuk **membuat dan memelihara** script |
| Mengurangi kesalahan akibat pekerjaan manual | Butuh kemampuan teknis |
| Menjalankan banyak test case secara konsisten | Perubahan UI atau sistem bisa membuat script perlu diperbarui |
| Cocok untuk **regression testing** | |

## 2.3 Perbedaan Manual dan Automated

| Manual Testing | Automated Testing |
|---|---|
| Dilakukan langsung oleh tester | Dilakukan menggunakan script/tools |
| Tidak harus membuat script | Membutuhkan automation script |
| Cenderung lebih lambat untuk pengujian berulang | Lebih cepat untuk pengujian berulang |
| Cocok untuk exploratory testing | Cocok untuk pengujian berulang |
| Bergantung pada pelaksanaan tester | Bergantung pada script dan tools |

> Kunci mengingat: **Manual = manusia yang menjalankan langkah pengujian. Automation = tools yang menjalankan langkah pengujian.**

## 2.4 Titik halus yang sering diujikan

### Automation bukan berarti "tanpa tester"

Tools yang menjalankan langkah, tetapi **manusia** tetap menentukan test case, menulis script, memeriksa hasil, dan memutuskan apa yang dilakukan dengan kegagalan. Hasil otomatis yang gagal belum tentu defect: bisa saja script-nya sudah usang.

### Biaya awal vs biaya per eksekusi

| | Manual | Automated |
|---|---|---|
| Biaya persiapan | Rendah | **Tinggi** (menulis dan menyiapkan script) |
| Biaya tiap kali dijalankan | **Tinggi** (waktu orang) | Rendah |
| Biaya pemeliharaan | Rendah | **Ada** (script harus mengikuti perubahan) |

Karena itu automation baru terasa untung bila test case **dijalankan berulang**. Bila sebuah pengujian hanya dilakukan sekali, manual sering lebih masuk akal.

### Kapan manual lebih tepat

- Penilaian subjektif: nyaman dipakai, tampilan enak dilihat.
- *Exploratory* dan *ad hoc* testing: tester menjelajah tanpa skrip.
- Fitur yang masih sering berubah, sehingga script cepat usang.
- Pengujian yang hanya dijalankan satu atau dua kali.

### Kapan automated lebih tepat

- Pengujian berulang, terutama **regression**.
- Banyak kombinasi data yang harus dicoba secara konsisten.
- Pengujian yang harus dijalankan sering, misalnya tiap build.

### Hubungan dengan Agile

Slide kuliah meletakkan **Agile Manifesto #1** di bagian ini: *Individuals and Interactions over Processes and Tools*. Pesannya: tools berguna, tetapi yang diutamakan adalah **orang dan interaksinya**. Automation melayani tim, bukan sebaliknya.

### Automation adalah dimensi sendiri

Automation **tidak menentukan** seberapa banyak tester tahu kode. Skrip Selenium yang hanya mengisi form dan membaca layar adalah **automated + black box**. Pengujian unit yang membuka isi method adalah **automated + white box**. Pengujian eksploratif tanpa kode adalah **manual + black box**.

|  | Black box | White box |
|---|---|---|
| **Manual** | Mengetik form login dan melihat hasilnya | Membaca kode lalu menjalankan satu per satu jalur if/else sendiri |
| **Automated** | Skrip Selenium mengisi form dan memeriksa dashboard | Skrip unit test yang memanggil method langsung |

## 2.5 Ringkasan bab

- Dua jenis: **manual** (manusia menjalankan) dan **automated** (tools menjalankan).
- Automated cocok untuk pengujian berulang dan regression, tetapi butuh script dan pemeliharaan.
- Manual cocok untuk exploratory dan penilaian pengalaman pengguna.
- Hasil automated tetap diperiksa manusia.
- Automation tidak sama dengan white/black box. Itu dimensi yang berbeda.
