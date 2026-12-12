# Rumah Luka Mojosari
Website katalog layanan dan reservasi Rumah Luka Mojosari merupakan proyek akhir mata kuliah **ER234302 Pemrograman Web (PWEB) — Kelompok 11**. Website ini dirancang untuk memudahkan masyarakat memperoleh informasi mengenai layanan perawatan luka, mengenal profil mitra, membaca ulasan, menemukan lokasi, dan mengajukan reservasi melalui WhatsApp. Administrator dapat mengelola katalog layanan melalui halaman admin yang terintegrasi dengan Firebase.

Website: https://rumah-luka-mojosari.web.app/

## 1. Tujuan proyek

- Menyediakan informasi klinik dan layanan perawatan luka dalam satu website.
- Mempermudah pengunjung mengajukan reservasi tanpa harus datang langsung ke lokasi.
- Memudahkan administrator memperbarui katalog layanan secara terpusat.
- Menerapkan desain responsif, komponen yang dapat digunakan kembali, serta integrasi database dan autentikasi.

## 2. Fitur website

### Halaman pengunjung (User View)

| Halaman | Fitur |
| --- | --- |
| Beranda | Pengenalan Rumah Luka Mojosari, foto klinik, komitmen pelayanan, dan akses cepat ke reservasi. |
| Profil | Informasi mengenai klinik, keunggulan, serta ilustrasi pendukung. |
| Layanan | Katalog layanan aktif dari Cloud Firestore dengan ikon sesuai nama layanan. |
| Testimoni | Ulasan Google Reviews melalui widget Elfsight. |
| Reservasi | Formulir nama, nomor WhatsApp, tanggal, waktu, dan pilihan layanan yang menyusun pesan secara otomatis untuk WhatsApp. |
| Lokasi | Informasi alamat, kontak, jam operasional, dan peta Google Maps. |

### Halaman administrator (Admin View)

| Halaman | Fitur |
| --- | --- |
| Login | Autentikasi email dan password serta pemeriksaan UID dan role admin. |
| Dashboard | Akses ke pengelolaan layanan dan tautan untuk melihat website pengunjung. |
| Kelola Layanan | Tambah, baca, ubah, hapus (CRUD), pengaturan urutan, dan status aktif/nonaktif layanan. |

Perubahan katalog dipantau secara realtime menggunakan `onSnapshot()`. Layanan aktif ditampilkan pada halaman Layanan dan pilihan reservasi. Ikon admin dan pengunjung menggunakan pemetaan aset lokal yang sama. Testimoni dan lokasi tidak dikelola melalui CRUD admin pada versi akhir.

Reservasi merupakan pengajuan melalui WhatsApp, bukan sistem pemesanan otomatis. Pengunjung masih harus mengirim pesan dan memperoleh konfirmasi dari klinik. Data formulir tidak disimpan oleh aplikasi ke Firestore.

## 3. Teknologi yang digunakan

| Teknologi | Kegunaan |
| --- | --- |
| HTML5 | Struktur halaman dan shared components. |
| CSS3 | Design system, layout, Flexbox, Grid, dan media query. |
| JavaScript (vanilla) | Interaksi, pemuatan komponen, validasi, dan pengelolaan data. |
| Firebase Authentication | Autentikasi administrator. |
| Cloud Firestore | Penyimpanan katalog layanan dan role administrator. |
| Firebase Hosting | Publikasi website. |
| Elfsight | Integrasi Google Reviews. |
| Google Maps Embed | Peta lokasi klinik. |
| WhatsApp Click to Chat | Pengiriman pesan pengajuan reservasi. |
| Git dan GitHub | Version control dan kolaborasi kelompok. |

Firebase Web SDK yang digunakan pada arsip akhir adalah versi `13.4.0`. Implementasi akhir menggunakan Firebase, bukan PHP dan MySQL. Website berbentuk multi-page application tanpa framework frontend atau proses build.

## 4. Pembagian tugas kelompok

| Anggota | Tanggung jawab | File dan cakupan pekerjaan |
| --- | --- | --- |
| **Nabila** | Mengembangkan halaman utama, navigasi, struktur layout, shared components, dan integrasi antarhalaman. Memastikan data database ditampilkan dengan baik pada halaman pengunjung serta menjaga konsistensi responsivitas dan melakukan pengujian akhir. | `index.html`, `pages/lokasi.html`, `css/style.css`, `css/responsive.css`, shared components, integrasi halaman pengunjung, responsive design, dan final testing. |
| **Aurelia** | Merancang wireframe, arahan visual, design system (warna, tipografi, dan spacing), serta mengimplementasikan desain halaman sesuai identitas mitra. Membuat logo dan aset visual, serta mengevaluasi dan memperbaiki tampilan website. | `pages/profil.html`, `pages/testimoni.html`, `css/style.css`, `css/admin.css`, CSS styling, design system, logo, aset, dan komponen visual. |
| **Vincent** | Mengembangkan autentikasi administrator, integrasi Firebase Authentication dan Cloud Firestore, CRUD layanan, pengolahan serta sinkronisasi data. Mengembangkan validasi formulir reservasi dan pembentukan pesan WhatsApp. | `firebase/`, `js/admin-auth.js`, `js/admin-layanan.js`, `js/visitor-data.js`, `js/reservation.js`, autentikasi, database, CRUD, validasi input, dan integrasi WhatsApp. |

Pembagian tugas menunjukkan tanggung jawab utama masing-masing anggota, bukan kepemilikan eksklusif file. Beberapa bagian, terutama styling dan integrasi, dikerjakan secara kolaboratif.

## 5. Struktur direktori

```text
rumah-luka-mojosari/
├── admin/
│   ├── index.html
│   ├── layanan.html
│   └── login.html
├── assets/
│   ├── icons/
│   └── images/
├── components/
│   ├── header.html
│   ├── footer.html
│   ├── cta.html
│   └── admin-header.html
├── css/
│   ├── style.css
│   ├── responsive.css
│   ├── admin.css
│   └── admin-responsive.css
├── firebase/
│   ├── firebase-config.js
│   ├── auth.js
│   └── firestore.js
├── js/
│   ├── components.js
│   ├── reservation.js
│   ├── visitor-data.js
│   ├── admin-auth.js
│   ├── admin-layanan.js
│   └── service-icons.js
├── pages/
│   ├── profil.html
│   ├── layanan.html
│   ├── testimoni.html
│   ├── reservasi.html
│   └── lokasi.html
├── index.html
├── firebase.json
├── .firebaserc
├── .gitignore
├── PROSES.md
├── AI-LOG.md
└── README.md
```

### Struktur database

**Collection `admins`** — Document ID harus sama dengan UID akun dari Firebase Authentication.

| Field | Tipe | Nilai |
| --- | --- | --- |
| `role` | String | `admin` |

**Collection `services`** — Satu dokumen untuk setiap layanan.

| Field | Tipe | Contoh |
| --- | --- | --- |
| `name` | String | `Luka Gangren` |
| `description` | String | `Perawatan luka akibat diabetes.` |
| `order` | Number (integer) | `1` |
| `isActive` | Boolean | `true` |

Katalog awal yang tersedia pada kode admin mencakup Luka Gangren, Luka Dicubitus, Luka Pasca Operasi, Luka Kanker, Luka Bakar, Luka Pasca Amputasi, dan Luka Kecelakaan. Data aktual bergantung pada isi Firestore. Ikon dipilih melalui `js/service-icons.js` berdasarkan nama layanan; layanan tanpa pemetaan menggunakan ikon cadangan.

## 6. Installation & Local Setup

Sebelum menjalankan project, pastikan perangkat telah memiliki:

- Git untuk mengunduh repository.
- Browser modern untuk mengakses website.
- Python atau local HTTP server lainnya untuk menjalankan website.
- Konfigurasi Firebase Web App yang sesuai dengan project.

### Clone Repository

Buka terminal, kemudian jalankan perintah berikut:

```bash
git clone https://github.com/nabilainiya/rumah-luka-mojosari.git
cd rumah-luka-mojosari
```

### Konfigurasi Firebase

Pastikan konfigurasi Firebase Web App tersedia pada file `firebase/firebase-config.js`.

Gunakan konfigurasi dari Firebase project yang sesuai agar fitur autentikasi administrator dan pengelolaan data layanan dapat berjalan.

**Catatan keamanan:**
- Jangan menyimpan password administrator di dalam source code.
- Jangan memasukkan service account private key atau kredensial rahasia ke repository.
- Pastikan akses Firebase dan Firestore Security Rules telah dikonfigurasi sesuai kebutuhan aplikasi.

### Menjalankan Website Secara Lokal

Website menggunakan JavaScript module dan pemuatan shared components. Oleh karena itu, website harus dijalankan melalui local HTTP server, bukan dengan membuka file HTML secara langsung menggunakan protokol `file://`.

Salah satu cara menjalankan server lokal menggunakan Python:

```bash
python -m http.server 8000
```

Setelah server berjalan, buka browser dan akses:

```text
http://localhost:8000
```

Website dapat dijalankan melalui halaman utama maupun halaman lain sesuai struktur direktori.

---

## 7. Deployment

Website dipublikasikan menggunakan Firebase Hosting.

Deployment dilakukan melalui Firebase CLI menggunakan akun Google yang memiliki izin terhadap Firebase project.

### Persiapan

Pastikan perangkat telah memiliki:
- Node.js.
- Firebase CLI.
- Akses ke Firebase project.
- Konfigurasi `firebase.json` dan `.firebaserc` yang sesuai.

### Proses Deployment

Jalankan perintah berikut melalui terminal pada direktori repository:

```bash
firebase login
firebase deploy --only hosting
```

Perintah tersebut digunakan untuk login ke Firebase dan melakukan deployment bagian Hosting.

### Verifikasi Deployment

Setelah deployment selesai:

1. Periksa hasil deployment melalui terminal.
2. Buka URL Firebase Hosting.
3. Pastikan halaman publik dapat diakses.
4. Periksa halaman admin dan fitur autentikasi.
5. Uji kembali pengelolaan layanan dan integrasi eksternal.

**URL website:** https://rumah-luka-mojosari.web.app/

---

## 8. Pengujian

Pengujian dilakukan untuk memastikan tampilan, fungsionalitas, integrasi, dan hak akses website berjalan sesuai kebutuhan.

Checklist berikut digunakan sebagai acuan verifikasi sebelum publikasi dan serah terima.

### Pengujian Halaman Publik

- [ ] Seluruh halaman dan shared components dimuat dengan benar.
- [ ] Gambar dan ikon tampil sesuai desain.
- [ ] Google Maps dan widget Elfsight dapat ditampilkan.
- [ ] Layout responsif pada perangkat mobile, tablet, dan desktop.
- [ ] Tidak terdapat horizontal overflow pada lebar layar 360 px.

### Pengujian Halaman Admin

- [ ] Login administrator dengan kredensial valid berhasil.
- [ ] Login dengan kredensial tidak valid ditolak.
- [ ] Pengguna tanpa hak administrator tidak dapat mengakses fungsi pengelolaan.
- [ ] Administrator dapat menambahkan layanan.
- [ ] Administrator dapat mengubah informasi layanan.
- [ ] Administrator dapat menghapus layanan.
- [ ] Pengaturan urutan dan status aktif/nonaktif berjalan sesuai kebutuhan.
- [ ] Logout dan pengalihan ke halaman login berfungsi.

### Pengujian Reservasi dan Integrasi

- [ ] Formulir menolak input yang tidak lengkap.
- [ ] Validasi nomor WhatsApp dan tanggal berjalan sesuai aturan.
- [ ] Pesan WhatsApp terbentuk sesuai input pengunjung.
- [ ] Pilihan layanan pada formulir sesuai dengan data layanan aktif.
- [ ] Perubahan data layanan tersinkronisasi pada halaman publik.

### Pengujian Keamanan dan Deployment

- [ ] Firestore Security Rules telah dikonfigurasi.
- [ ] Hak akses administrator diuji.
- [ ] Tidak terdapat password atau kredensial rahasia dalam repository.
- [ ] Website dapat diakses melalui URL Firebase Hosting.
- [ ] Halaman publik dan admin diperiksa kembali setelah deployment.

Checklist ini merupakan acuan pengujian. Status setiap item perlu diperbarui berdasarkan hasil pemeriksaan aktual, bukan dianggap berhasil hanya karena telah tercantum dalam daftar.

---

## 9. Batasan Sistem

Versi akhir website memiliki beberapa batasan sesuai ruang lingkup proyek dan kebutuhan mitra.

| No. | Aspek | Batasan |
|---|---|---|
| 1 | Reservasi | Formulir hanya meneruskan data pengajuan ke WhatsApp. Tidak tersedia penyimpanan reservasi, pemantauan status, atau konfirmasi otomatis. |
| 2 | Pengelolaan Lokasi | Informasi alamat, kontak, dan jam operasional tidak dapat diperbarui melalui dashboard admin. |
| 3 | Pengelolaan Testimoni | Testimoni ditampilkan menggunakan widget Elfsight dan tidak dikelola melalui fitur CRUD admin. |
| 4 | Pengelolaan Admin | Fitur CRUD pada dashboard difokuskan pada katalog layanan. |
| 5 | Konfirmasi Reservasi | Pengunjung tetap perlu memperoleh balasan atau konfirmasi langsung dari pihak klinik melalui WhatsApp. |

Batasan tersebut ditetapkan agar fitur yang dikembangkan tetap sesuai dengan kebutuhan mitra dan waktu pengerjaan proyek.

---

## 10. Dokumentasi Penggunaan AI

ChatGPT dan Claude digunakan sebagai alat bantu pengembangan, penjelasan teknis, revisi UI, debugging, dan audit kode. Riwayat prompt, jawaban AI, serta evaluasi dan perubahan mahasiswa didokumentasikan dalam [AI-LOG.md](AI-LOG.md). Keputusan desain, pembagian tugas, dan evaluasi hasil tetap dilakukan oleh kelompok.

---

## 11. Dokumentasi Proyek

Dokumentasi pendukung yang tersedia dalam repository:

| Dokumen | Keterangan |
|---|---|
| [README.md](README.md) | Dokumentasi utama repository, fitur, teknologi, dan informasi teknis proyek. |
| [PROSES.md](PROSES.md) | Dokumentasi proses pengembangan, rancangan sistem, keputusan desain, kendala, dan validasi. |
| [AI-LOG.md](AI-LOG.md) | Dokumentasi penggunaan AI oleh anggota kelompok selama pengembangan. |

---

## 12. Penutup

Proyek ini dikembangkan sebagai bagian dari mata kuliah Pemrograman Web untuk membantu Rumah Luka Mojosari menyediakan informasi layanan dan akses reservasi secara digital. Website menggabungkan desain responsif, pengelolaan katalog terpusat, dan integrasi layanan eksternal dengan tetap membatasi akses pengelolaan kepada administrator.

**Kelompok 11 — Nabila, Aurelia, dan Vincent**
