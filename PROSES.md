# PROSES
## Pengembangan Website Rumah Luka Mojosari

| Informasi | Keterangan |
|---|---|
| Mata Kuliah | Pemrograman Web (PWEB) |
| Nama Proyek | Website Rumah Luka Mojosari |
| Mitra | Rumah Luka Mojosari, Mojokerto |

---

## 1. Mitra dan Permasalahan

### 1.1 Profil Mitra

Rumah Luka Mojosari merupakan penyedia layanan perawatan luka yang berlokasi di Mojosari, Mojokerto. Mitra mulai beroperasi sekitar tahun 2015/2016 dan berfokus membantu pasien memperoleh perawatan luka agar risiko komplikasi, termasuk amputasi akibat luka diabetes, dapat dikurangi.

Layanan yang diberikan meliputi:

| No. | Jenis Layanan |
|---|---|
| 1 | Perawatan luka diabetes/gangren |
| 2 | Perawatan luka tekan atau dekubitus |
| 3 | Perawatan luka pascaoperasi |
| 4 | Perawatan luka kanker |
| 5 | Perawatan luka bakar |
| 6 | Perawatan luka pascaamputasi |
| 7 | Perawatan luka akibat kecelakaan |
| 8 | Layanan home care |
| 9 | Khitan |

Pasien dapat mengetahui layanan mitra melalui rujukan maupun pencarian informasi secara daring.

### 1.2 Kondisi Sebelum Pengembangan Website

Sebelum website dikembangkan, informasi mengenai profil, jenis layanan, dan cara menghubungi mitra belum tersaji dalam satu media digital yang terstruktur.

Kondisi tersebut menimbulkan beberapa kebutuhan:

| No. | Permasalahan | Kebutuhan |
|---|---|---|
| 1 | Informasi profil dan layanan belum terpusat. | Media informasi yang terstruktur dan mudah ditemukan. |
| 2 | Calon pasien perlu menghubungi klinik untuk mengetahui layanan. | Informasi awal mengenai jenis layanan yang tersedia. |
| 3 | Informasi alamat, kontak, jam operasional, dan lokasi perlu dicari dari kanal berbeda. | Informasi lokasi dan kontak yang jelas. |
| 4 | Calon pasien perlu menghubungi mitra secara langsung untuk mengajukan janji perawatan. | Jalur praktis untuk mengajukan permintaan reservasi. |
| 5 | Mitra membutuhkan cara memperbarui daftar layanan tanpa mengubah kode website. | Halaman admin untuk mengelola informasi layanan. |

### 1.3 Solusi yang Dikembangkan

Berdasarkan permasalahan tersebut, kelompok mengembangkan website publik sebagai pusat informasi Rumah Luka Mojosari.

Website terdiri atas dua bagian utama:

**A. Website Publik**
- Profil Rumah Luka Mojosari.
- Informasi layanan.
- Testimoni pasien.
- Informasi lokasi dan kontak.
- Formulir reservasi yang meneruskan data ke WhatsApp klinik.

**B. Halaman Admin**
- Autentikasi administrator.
- Pengelolaan daftar layanan.
- Penambahan, pengubahan, dan penghapusan informasi layanan.

---

## 2. Rancangan Struktur Data

Website menggunakan Firebase Authentication untuk autentikasi administrator dan Cloud Firestore untuk menyimpan data layanan.

### 2.1 Firebase Authentication

Akun administrator dikelola menggunakan Firebase Authentication dengan metode Email/Password.

| Komponen | Fungsi |
|---|---|
| Email | Identitas login administrator. |
| Password | Digunakan untuk proses autentikasi. |
| UID | Identitas unik pengguna yang digunakan untuk pemeriksaan hak administrator. |

Password tidak disimpan sebagai field biasa di Firestore.

### 2.2 Cloud Firestore

Struktur akhir yang disesuaikan dengan ruang lingkup website berfokus pada dua collection berikut:

| Collection | Fungsi |
|---|---|
| `admins` | Menandai UID pengguna yang memiliki hak administrator. |
| `services` | Menyimpan daftar layanan yang ditampilkan pada website publik dan dikelola melalui halaman admin. |

**Detail penggunaan collection:**

**1. `admins`**
- Document ID menggunakan UID Firebase Authentication.
- Digunakan untuk memeriksa hak akses administrator.

**2. `services`**
- Menyimpan informasi layanan.
- Field mengikuti kebutuhan tampilan dan pengelolaan layanan, antara lain nama layanan, deskripsi, informasi harga/daftar harga, urutan tampilan jika diperlukan, status aktif/nonaktif, serta data pendukung kartu layanan.
- Nama field dan tipe data mengikuti implementasi final pada `firebase/firestore.js` dan form admin.

Rancangan awal pernah membahas collection `categories`, `testimonials`, dan `location`. Namun, tidak seluruh rancangan tersebut dipertahankan pada ruang lingkup akhir.

### 2.3 Data yang Tidak Disimpan di Firestore

| Data | Implementasi Akhir | Alasan |
|---|---|---|
| Lokasi dan kontak | Ditampilkan secara statis pada website. | Alamat, nomor WhatsApp, dan jam operasional tidak dikelola melalui admin. |
| Testimoni | Menggunakan widget Elfsight yang terhubung dengan Google Reviews. | Tidak memerlukan CRUD testimoni di Firestore. |
| Reservasi | Formulir meneruskan pengguna ke WhatsApp. | Data reservasi tidak disimpan sebagai dokumen di Firestore. |

### 2.4 Gambaran Alur Data

```text
Firebase Authentication
          |
          | UID pengguna
          v
Firestore: admins
          |
          | Pemeriksaan hak administrator
          v
     Halaman Admin
          |
          | CRUD layanan
          v
Firestore: services
          |
          | Data dibaca website publik
          v
Halaman Layanan dan pilihan layanan Reservasi


Halaman Lokasi     --> Informasi statis
Halaman Testimoni  --> Elfsight / Google Reviews
Form Reservasi     --> WhatsApp klinik
```

---

## 3. Keputusan Desain dan Alasannya

### 3.1 Reservasi Melalui WhatsApp

<aside>
**Keputusan:** Formulir reservasi meneruskan pengguna ke WhatsApp, bukan menyimpan data reservasi di Firestore.
</aside>

Kelompok memilih agar formulir reservasi mengarahkan pengguna ke WhatsApp klinik dengan pesan yang disusun otomatis berdasarkan input formulir.

**Pertimbangan keputusan:**

| No. | Alasan |
|---|---|
| 1 | Sesuai dengan cara komunikasi dan konfirmasi yang digunakan mitra. |
| 2 | Pihak klinik dapat menerima permintaan secara langsung melalui kanal komunikasi yang sudah digunakan. |
| 3 | Kelompok tidak perlu membangun sistem penyimpanan, pemantauan status, dan pengelolaan antrean reservasi yang lebih kompleks. |
| 4 | Data pasien tidak perlu disimpan sebagai data reservasi baru di database website. |

**Implikasi terhadap sistem:**

Pengiriman formulir belum berarti reservasi telah terkonfirmasi. Pengguna tetap perlu memperoleh balasan atau konfirmasi dari pihak klinik melalui WhatsApp.

---

## 4. Bug dan Kendala yang Ditemui

Selama proses pengembangan, kelompok menemukan beberapa kendala pada tampilan dan fungsionalitas website.

### 4.1 Ringkasan Kendala

| No. | Kendala | Penyebab yang Ditemukan | Penyelesaian |
|---|---|---|---|
| 1 | Gambar layanan tidak tampil. | Aset gambar tidak tersedia atau jalurnya tidak sesuai. | Memeriksa referensi gambar, memastikan aset tersedia, menambahkan placeholder, dan menyesuaikan CSS. |
| 2 | Area hover navigasi terlalu besar dan berdekatan. | Padding dan jarak antar-tautan terlalu lebar. | Memperkecil padding, menambahkan margin, dan menggunakan transition. |
| 3 | Sticky header tidak bekerja sesuai harapan. | Properti sticky diterapkan pada elemen header, bukan wrapper komponen. | Memindahkan `position: sticky` ke wrapper header. |
| 4 | Halaman admin tertahan pada pemeriksaan akses. | Script atau komponen tidak berhasil dimuat akibat jalur file atau nama komponen yang tidak sesuai. | Memeriksa error 404, nama file, dan jalur pemanggilan script. |

### 4.2 Detail Penyelesaian

**A. Gambar layanan tidak tampil**

Penyelesaian:
1. Memeriksa referensi gambar pada HTML yang dihasilkan JavaScript.
2. Memastikan file aset tersedia di folder yang benar.
3. Menambahkan aset placeholder yang diperlukan.
4. Menyesuaikan CSS agar gambar memenuhi lebar kartu dan memiliki ukuran konsisten.

Contoh penyesuaian CSS:

```css
.service-card .visual {
    width: 100%;
    height: 160px;
    aspect-ratio: auto;
    object-fit: contain;
    padding: 16px 24px;
    border-radius: 0;
    background: linear-gradient(135deg, #e5f3ec, #d1e8e2);
}
```

**B. Area hover navigasi terlalu besar**

Penyelesaian:
- Memperkecil padding pada tautan navigasi.
- Menambahkan margin antar-tautan.
- Menggunakan transition agar perubahan hover tetap halus.

Contoh penyesuaian CSS:

```css
nav a {
    display: block;
    padding: 7px 12px;
    margin: 4px 0;
    border-radius: 7px;
    transition: background-color .18s, color .18s;
}
```

**C. Sticky header tidak bekerja sesuai harapan**

Penyelesaian:

Properti sticky dipindahkan ke wrapper tempat komponen header dimuat. Wrapper diberi `top: 0` dan `z-index` agar tetap berada di bagian atas halaman.

```css
#header {
    position: sticky;
    top: 0;
    z-index: 1000;
}
```

Pendekatan serupa diterapkan pada wrapper `#admin-header`. Pada CSS admin, animasi page-load menggunakan opacity tanpa transform agar tidak mengganggu perilaku sticky.

**D. Halaman admin tertahan pada pemeriksaan akses**

Penyelesaian:
1. Memeriksa error 404 melalui browser Console.
2. Memastikan nama file komponen sesuai, termasuk `admin-navigation.html`.
3. Memperbaiki jalur pemanggilan script dan komponen berdasarkan root repository.
4. Menguji kembali proses pemuatan halaman admin dan autentikasi.

---

## 5. Alur Pengembangan dan Evaluasi

Pengembangan website dilakukan melalui beberapa tahapan berikut:

| Tahap | Aktivitas |
|---|---|
| 1. Identifikasi kebutuhan | Mengidentifikasi kebutuhan mitra dan informasi yang perlu ditampilkan. |
| 2. Perancangan | Menyusun rancangan halaman publik dan admin. |
| 3. Implementasi antarmuka | Mengembangkan tampilan menggunakan HTML, CSS, dan JavaScript. |
| 4. Integrasi backend | Mengintegrasikan Firebase Authentication dan Cloud Firestore untuk pengelolaan layanan. |
| 5. Integrasi layanan eksternal | Mengintegrasikan Google Reviews melalui Elfsight, Google Maps Embed, dan reservasi melalui WhatsApp. |
| 6. Pengujian | Menguji tampilan, responsivitas, fungsi layanan, autentikasi, dan navigasi. |
| 7. Evaluasi mitra | Meminta mitra meninjau hasil website melalui video demonstrasi. |
| 8. Perbaikan | Mengumpulkan feedback mitra dan melakukan perbaikan. |
| 9. Serah terima | Menjadwalkan Zoom Meeting setelah hasil akhir disetujui mitra. |

---

## 6. Validasi Sebelum Serah Terima

Sebelum website diserahkan kepada mitra, kelompok melakukan pemeriksaan terhadap beberapa aspek berikut.

| No. | Aspek Validasi | Kriteria Pemeriksaan |
|---|---|---|
| 1 | Informasi layanan | Nama layanan, deskripsi, dan harga sesuai informasi yang dikonfirmasi mitra. |
| 2 | Informasi kontak | Alamat, nomor WhatsApp, dan jam operasional sesuai kondisi aktual. |
| 3 | Integrasi eksternal | Link WhatsApp, Google Maps, dan widget testimoni berfungsi. |
| 4 | Hak akses admin | Login administrator dan pemeriksaan hak akses telah diuji. |
| 5 | Pengelolaan layanan | Fitur penambahan, pengubahan, dan penghapusan layanan telah diuji. |
| 6 | Keamanan | Tidak ada kredensial rahasia atau password di repository. |
| 7 | Deployment | Perubahan telah di-deploy ke Firebase Hosting dan diperiksa pada URL publik. |
| 8 | Feedback mitra | Feedback final mitra telah ditindaklanjuti sebelum serah terima. |

