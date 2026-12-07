# Rumah Luka Mojosari
Website katalog layanan dan reservasi Rumah Luka Mojosari merupakan proyek akhir mata kuliah **ER234302 Pemrograman Web (PWEB) — Kelompok 11**. Website ini dirancang untuk memudahkan masyarakat memperoleh informasi mengenai layanan perawatan luka, mengenal profil mitra, membaca ulasan, menemukan lokasi, dan mengajukan reservasi melalui WhatsApp. Administrator dapat mengelola katalog layanan melalui halaman admin yang terintegrasi dengan Firebase.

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
| Reservasi | Formulir nama, nomor WhatsApp, tanggal, waktu, dan pilihan layanan yang terhubung dengan Firestore. Pesan reservasi diteruskan ke WhatsApp. |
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
| **Nabila** | Mengembangkan halaman utama, navigasi, struktur layout, shared components, dan integrasi antarhalaman. Memastikan data database ditampilkan dengan baik pada halaman pengunjung serta menjaga konsistensi responsivitas dan melakukan pengujian akhir. | `index.html`, `pages/lokasi.html`, `css/style.css`, shared components, integrasi halaman pengunjung, responsive design, dan final testing. |
| **Aurelia** | Merancang wireframe, arahan visual, design system (warna, tipografi, dan spacing), serta mengimplementasikan desain halaman sesuai identitas mitra. Membuat logo dan aset visual, serta mengevaluasi dan memperbaiki tampilan website. | `pages/profil.html`, `pages/testimoni.html`, `css/style.css`, `css/admin.css`, CSS styling, design system, logo, aset, dan komponen visual. |
| **Vincent** | Mengembangkan autentikasi administrator, integrasi Firebase Authentication dan Cloud Firestore, CRUD layanan, pengolahan serta sinkronisasi data. Mengembangkan validasi formulir reservasi dan pembentukan pesan WhatsApp. | `firebase/`, `js/admin-auth.js`, `js/admin-layanan.js`, `js/visitor-data.js`, `js/reservation.js`, autentikasi, database, CRUD, validasi input, dan integrasi WhatsApp. |

Pembagian tugas menunjukkan tanggung jawab utama masing-masing anggota, bukan kepemilikan eksklusif file. Beberapa bagian, terutama styling dan integrasi, dikerjakan secara kolaboratif. Cakupan Vincent disesuaikan dengan teknologi dan fitur pada implementasi akhir: Firebase menggantikan rancangan PHP/MySQL, sedangkan lokasi bersifat statis dan testimoni menggunakan Elfsight.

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

## 6. Pengujian
Checklist berikut digunakan untuk pengujian akhir sebelum pengumpulan atau publikasi:

- [ ] Seluruh halaman dan shared components dimuat dengan benar.
- [ ] Gambar, ikon, Google Maps, dan Elfsight tampil.
- [ ] Layout tidak mengalami horizontal overflow pada 360 px, tablet, dan desktop.
- [ ] Login valid berhasil dan kredensial salah ditolak.
- [ ] Pengunjung tanpa hak admin tidak dapat melakukan perubahan data.
- [ ] Tambah, edit, hapus, urutan, dan status layanan berjalan sesuai kebutuhan.
- [ ] Perubahan layanan tersinkronisasi pada katalog dan pilihan reservasi.
- [ ] Formulir menolak input tidak lengkap, nomor tidak valid, dan tanggal lampau.
- [ ] Pesan reservasi WhatsApp sesuai dengan input pengguna.
- [ ] Logout dan pengalihan ke halaman login berfungsi.
- [ ] Security Rules aktif dan deployment diuji melalui site Hosting.

Checklist ini merupakan rencana verifikasi, bukan klaim bahwa seluruh pengujian telah berhasil. Pemeriksaan statis sebelumnya belum menggantikan pengujian browser dan Firebase aktif.

## 7. Dokumentasi penggunaan AI
ChatGPT digunakan sebagai alat bantu pengembangan, penjelasan teknis, revisi UI, debugging, dan audit kode. Riwayat prompt, jawaban AI, serta evaluasi dan perubahan mahasiswa didokumentasikan dalam [AI-LOG.md](AI-LOG.md). Keputusan desain, pembagian tugas, dan evaluasi hasil tetap dilakukan oleh kelompok.

## 8. Penutup
Proyek ini dikembangkan sebagai bagian dari mata kuliah Pemrograman Web untuk membantu Rumah Luka Mojosari menyediakan informasi layanan dan akses reservasi secara digital. Website menggabungkan desain responsif, pengelolaan katalog terpusat, dan integrasi layanan eksternal dengan tetap membatasi akses pengelolaan kepada administrator.

**Kelompok 11 — Nabila, Aurelia, dan Vincent**
