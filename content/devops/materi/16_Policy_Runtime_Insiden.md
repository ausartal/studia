# 16. Policy-as-Code, Runtime Security, dan Respons Insiden

## 16.1 Menutup loop

Kontrol sebelumnya menurunkan peluang kegagalan, tetapi tidak menghapus ketidakpastian: konfigurasi berubah setelah build, kredensial disalahgunakan, perilaku tak terduga muncul. Maka sistem butuh kemampuan **prevent, enforce, detect, respond, recover, learn** secara berlapis (defense-in-depth).

## 16.2 Policy-as-code

Aturan organisasi dinyatakan sebagai kode: disimpan di version control, direview, diuji, dirilis, dan dipensiunkan. **OPA** (Open Policy Agent) mengevaluasi kebijakan atas data terstruktur; **Rego** adalah bahasa deklaratifnya; **Conftest** menjalankan kebijakan Rego terhadap berkas konfigurasi (Compose, Dockerfile, manifest).

| Istilah | Arti |
|---|---|
| **Input** | Data yang dievaluasi |
| **Policy** | Aturan |
| **Decision** | Hasil (allow, deny, pesan) |
| **Enforcement point** | Tempat keputusan ditegakkan |
| **Evidence** | Bukti keputusan |

Policy lulus **tidak membuktikan seluruh keamanan container**; ia hanya memeriksa apa yang ia modelkan. **Intentional negative test** wajib: sengaja beri input yang melanggar dan pastikan policy menolak. Kalau tidak, gate yang selalu hijau tak ketahuan.

## 16.3 Enforcement, exception, fail-safe

Policy bisa ditegakkan di workstation, pre-commit, pull request, build, registry, deploy, atau admission. Makin awal, makin murah; makin dekat eksekusi, makin representatif. Gunakan beberapa titik secara proporsional. **Exception sehat** punya pemilik, alasan, scope, dan tanggal kedaluwarsa; **bypass permanen** tidak. Rancang **fail-safe**: bila engine kebijakan gagal, apa yang terjadi?

## 16.4 Runtime security dengan Falco

Runtime security mengamati event saat host dan container berjalan, lalu membandingkannya dengan aturan atau baseline. **Falco** mengonsumsi stream event (system call) dan mengevaluasinya dengan rule yang punya **condition, output, priority**, serta opsional exception dan tag. Contoh deteksi: shell interaktif di container, perubahan berkas sensitif, eskalasi privilege.

- **Priority** bukan kepastian serangan terjadi. Satu alert bukan bukti kompromi tanpa validasi.
- Uji dengan **kontrol negatif**: aktivitas normal tidak boleh memicu rule.
- Jalankan percobaan hanya di VM Linux sekali pakai dan dengan stimulus yang diotorisasi.

Hardening dan deteksi **saling melengkapi**: deteksi tidak membenarkan container yang longgar (seccomp, capabilities, rootless, read-only tetap dipakai).

## 16.5 Dari event ke insiden

| Istilah | Arti |
|---|---|
| **Event** | Catatan bahwa sesuatu terjadi |
| **Alert** | Event atau korelasi yang memenuhi rule |
| **Finding** | Hasil analisis tentang kelemahan atau penyimpangan |
| **Insiden** | Kejadian yang nyata atau berpotensi membahayakan CIA/tujuan organisasi dan butuh respons terkoordinasi |

Siklus respons: **triage, containment, preservasi evidence, eradication, recovery, lessons learned**. Contoh containment: putus network container yang dicurigai, bukan langsung menghapusnya.

## 16.6 Evidence dan chain of custody

Container mudah diganti, tetapi **ephemerality bukan alasan mengabaikan forensik**. Evidence volatil ada di proses, memori, koneksi, layer filesystem, dan buffer log; sebagian lain di registry, CI/CD, IAM, digest, SBOM, signature, dan repository. Amankan lebih dulu yang paling mudah hilang, catat siapa menangani apa dan kapan (**chain of custody**).

- `docker exec` mengubah keadaan container sehingga mengurangi nilai forensik; berhati-hatilah.
- **Checksum** membuktikan berkas tidak berubah sejak dihitung, **bukan** bahwa isinya benar atau bahwa kejadiannya sah.

## 16.7 Detection engineering dan pembelajaran

Perlakukan rule seperti produk: tujuan, sumber data, versi, pemilik, fixture uji, event yang diharapkan, kontrol false positive, runbook, severity, dan tinjauan berkala. Uji pada event positif dan negatif. **Postmortem** harus menghasilkan perubahan yang dapat diverifikasi: temuan menjadi regression control, policy, update threat model, atau backlog engineering.

> Kunci mengingat: policy mencegah di depan, runtime mendeteksi saat berjalan, respons memulihkan, dan pembelajaran menutup lingkaran.
