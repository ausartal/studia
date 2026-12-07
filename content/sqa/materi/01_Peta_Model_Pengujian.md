# 1. Peta Model Pengujian dan Empat Dimensi

## 1.1 QA, QC, dan Testing

Tiga istilah ini sering tertukar. Ketiganya berhubungan, tetapi tidak sama.

| Istilah | Fokus | Sifat | Contoh kegiatan |
|---|---|---|---|
| **Quality Assurance (QA)** | **Proses**: memastikan cara kerja tim menghasilkan produk bermutu | Pencegahan (*preventive*) | Menetapkan standar, review proses, audit, pelatihan |
| **Quality Control (QC)** | **Produk**: memeriksa hasil kerja memenuhi syarat mutu | Pendeteksian (*detective*) | Inspeksi, review, pengujian |
| **Testing** | **Eksekusi**: menjalankan software untuk menemukan defect dan menilai kualitas | Bagian dari QC | Menjalankan test case, mencatat defect |

Urutan cakupan dari yang terluas: **QA ⊃ QC ⊃ Testing**. Testing adalah salah satu cara QC, dan QC adalah salah satu bagian dari QA.

> Kunci mengingat: **QA = membangun dengan benar. QC = memeriksa hasilnya. Testing = menjalankan produknya.**

## 1.2 Satu aktivitas, banyak label

Pengujian bisa digolongkan dengan **banyak cara**. Model yang dipakai di kuliah (*Agile Software Testing Model*, berdasarkan **McCall Quality Model**) menyusun jenis pengujian ke dalam beberapa kelompok. Empat kelompok yang menjadi fokus belajar di sini:

| Dimensi | Pertanyaan yang dijawab | Pilihan di dalamnya |
|---|---|---|
| **Automation** | *Bagaimana* langkah pengujian dijalankan? | Manual, Automated |
| **Code Transparency** | *Seberapa banyak* tester tahu isi kode? | White box, Grey box, Black box |
| **Change-Related** | Pengujian dilakukan *setelah perubahan apa*, untuk memastikan apa? | Confirmation (re-testing), Regression |
| **Testers** | *Siapa* yang menguji? | Alpha, Beta |

Karena keempatnya menjawab pertanyaan yang **berbeda**, satu kegiatan pengujian bisa mendapat **satu label dari tiap dimensi sekaligus**.

**Contoh.** Tim internal menjalankan skrip Selenium untuk mengulang seluruh skenario login, register, dan dashboard setelah sebuah bug diperbaiki. Tim tidak membuka kode sumber.

| Dimensi | Label | Alasan |
|---|---|---|
| Automation | Automated | Dijalankan skrip dan tools |
| Code Transparency | Black box | Hanya input dan output, kode tidak dibuka |
| Change-Related | Regression | Memastikan fitur lain tidak rusak setelah perubahan |
| Testers | Alpha | Pelaku tim internal developer |

```mermaid
flowchart LR
  T["Satu kegiatan pengujian"] --> A["Automation<br/>manual / automated"]
  T --> C["Code Transparency<br/>white / grey / black"]
  T --> R["Change-Related<br/>confirmation / regression"]
  T --> S["Testers<br/>alpha / beta"]
```

> Jebakan umum di ujian: menganggap dimensi-dimensi itu saling meniadakan. **Manual vs Automated** adalah pilihan dalam satu dimensi, bukan lawan dari White box atau Regression.

## 1.3 Peta lengkap model (konteks)

Slide kuliah menampilkan peta yang lebih besar. Bagian di luar empat dimensi di atas **tidak** menjadi fokus catatan, tetapi perlu dikenali agar tidak tertukar saat muncul sebagai pengecoh.

| Kelompok McCall | Jenis pengujian yang dipetakan |
|---|---|
| **Product Operation** | #1 Correctness (positive testing: unit, integration, system, acceptance), #2 Reliability (negative testing, robustness), #3 Usability (workflow, accessibility, localization, globalization), #4 Integrity (security, vulnerability, penetration), #5 Efficiency (performance, stress, endurance, load, concurrency, ramp, volume, storage, benchmark) |
| **Product Revision** | #6 Maintainability, #7 Flexibility, #8 Testability (static testing, code review) |
| **Product Transition** | #9 Portability, #10 Reusability, #11 Interoperability (binary portability, conversion, cross browser, backward dan forward compatibility, interoperability) |
| **Test case sampling** | All-pairs, boundary value, smoke, monkey (lebih kaku) hingga breadth, equivalence partitioning, sanity, gorilla, depth, ad hoc/exploratory (lebih fleksibel) |
| **Dimensi umum** | Automation, Code Transparency, Change-Related, Testers |

Dua catatan penting dari slide:

- **Beta testing dalam Agile tidak dilakukan di akhir development.** Perwakilan user bisa terlibat di tiap iterasi.
- Slide menyebut prinsip **Agile Manifesto #1: *Individuals and interactions over processes and tools***. Ini diletakkan tepat di bagian Automation sebagai pengingat bahwa tools membantu, tetapi tidak menggantikan orang dan komunikasi.

## 1.4 Istilah dasar yang dipakai di semua bab

| Istilah | Arti singkat |
|---|---|
| **Test case** | Satu skenario uji: kondisi awal, input, langkah, dan hasil yang diharapkan |
| **Expected result** | Hasil yang seharusnya terjadi menurut requirement |
| **Actual result** | Hasil yang benar-benar terjadi saat dijalankan |
| **Defect / bug** | Penyimpangan actual dari expected result akibat kesalahan pada software |
| **Requirement** | Kebutuhan yang menjadi acuan benar atau salahnya hasil |
| **Test script** | Instruksi yang bisa dijalankan mesin (dalam automation) |
| **Test suite** | Kumpulan test case yang dijalankan bersama |

Pengujian selalu membandingkan **actual vs expected**. Bila sama, test case **lulus (*pass*)**. Bila berbeda, **gagal (*fail*)** dan dicatat sebagai defect.

## 1.5 Ringkasan bab

- QA berfokus proses, QC berfokus produk, testing adalah eksekusi.
- Ada empat dimensi: **Automation, Code Transparency, Change-Related, Testers**.
- Dimensi menjawab pertanyaan berbeda, jadi satu pengujian bisa punya empat label.
- Beta testing di Agile tidak harus di akhir.
