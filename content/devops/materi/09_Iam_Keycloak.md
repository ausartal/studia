# 9. IAM dengan Keycloak

## 9.1 Identitas, autentikasi, otorisasi

**Identity and Access Management** mengatur bagaimana identitas dibentuk, dibuktikan, diberi hak, dan dihentikan. Tanpa IAM terpusat, tiap aplikasi membuat autentikasi sendiri sehingga audit dan kontrol akses sulit.

| Konsep | Pertanyaan |
|---|---|
| **Autentikasi** | Siapa kamu? |
| **Otorisasi** | Boleh melakukan apa pada objek ini? |

**Keycloak** adalah identity provider dengan konsep **realm, client, user, group, role, session**, dan federasi. Menjalankannya di container memudahkan lab, tetapi kredensial admin default dan mode development tidak layak untuk produksi.

## 9.2 OAuth 2.0 dan OpenID Connect

- **OAuth 2.0**: kerangka *delegasi otorisasi*.
- **OpenID Connect (OIDC)**: lapisan *identitas* di atas OAuth 2.0.

| Token | Fungsi |
|---|---|
| Access token | Mengakses resource server (API) |
| ID token | Memberi tahu **client** bahwa autentikasi terjadi; bukan pengganti access token untuk API |
| Refresh token | Memperoleh access token baru; sangat sensitif |

**Authorization Code Flow**: aplikasi tidak pernah menerima password pengguna. Ia menerima *authorization code* yang ditukar dengan token dari identity provider. Untuk aplikasi interaktif, pakai Authorization Code **dengan PKCE**; **Client Credentials** untuk komunikasi mesin ke mesin.

```mermaid
sequenceDiagram
  participant U as Pengguna
  participant A as Aplikasi
  participant K as Keycloak
  U->>A: Buka halaman
  A->>K: Redirect untuk login
  U->>K: Kredensial
  K->>A: Authorization code
  A->>K: Tukar code dengan token
  K->>A: Access dan ID token
```

## 9.3 Validasi JWT

JWT ditandatangani. Resource server harus:

1. Mengambil kunci publik dari endpoint **JWKS** Keycloak.
2. **Memverifikasi signature**.
3. Memeriksa `iss` (issuer), `aud` (audience), `exp` (kedaluwarsa), dan waktu aktif.
4. Mengambil peran dari claim seperti `realm_access.roles` atau `resource_access`.
5. Menolak request bila peran tidak sesuai kebijakan endpoint.

Hanya membaca payload (decode base64) **tanpa verifikasi signature** adalah kesalahan kritis. Batasi algoritme yang diterima menurut kebijakan lokal; jangan percaya algoritme yang dinyatakan token. Siapkan penanganan **rotasi kunci**.

## 9.4 Otorisasi di resource server

IdP menerbitkan claim, tetapi **resource server** yang menegakkan otorisasi di setiap request. Menyembunyikan tombol di UI bukan kontrol akses karena client bisa dimodifikasi. Pertimbangkan subject, action, resource, tenant, dan konteks. **RBAC** mudah dipahami; **ABAC** lebih fleksibel namun butuh tata kelola atribut. Untuk otorisasi tingkat objek, pastikan pengguna memang berhak atas objek yang diminta.

## 9.5 Siklus hidup identitas

**Joiner, mover, leaver**: akun dibuat atas otoritas, hak berubah saat tanggung jawab berubah, akses dicabut segera saat hubungan berakhir. Akun tak aktif, service account tanpa pemilik, dan role yang terus bertambah menyebabkan **privilege creep**. Lakukan review akses berkala, pemisahan tugas, dan catat tindakan admin. **MFA** terutama untuk administrator.

## 9.6 Deployment dan batas kepercayaan

Taruh Keycloak dan PostgreSQL di network internal; publikasikan hanya endpoint yang perlu, lewat TLS. Hostname, proxy mode, redirect URI, dan origin harus konsisten. Secret client dan password database dipasang saat runtime. Perubahan mapper, role, key, atau redirect URI adalah **perubahan keamanan** dan perlu review.

**SSO** mengurangi beban pengguna tetapi memusatkan risiko identitas. Endpoint terlindungi harus **gagal tertutup** saat IdP tak tersedia. IAM tidak menggantikan validasi token dan kebijakan objek di aplikasi.

> Logout pada aplikasi berbasis token: akhiri sesi di IdP dan batasi umur token, bukan hanya menghapus token di browser.
