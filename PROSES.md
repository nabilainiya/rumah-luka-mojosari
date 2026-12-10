PROSES — Pengembangan Website Rumah Luka Mojosari
Mata kuliah: Pemrograman Web (PWEB)  
Proyek: Website Rumah Luka Mojosari
---
1. Mitra dan Permasalahan
Rumah Luka Mojosari merupakan penyedia layanan perawatan luka yang berlokasi di Mojosari, Mojokerto. Mitra mulai beroperasi sekitar tahun 2015/2016 dan berfokus membantu pasien memperoleh perawatan luka agar risiko komplikasi, termasuk amputasi akibat luka diabetes, dapat dikurangi.
Layanan yang diberikan mencakup perawatan luka diabetes/gangren, luka tekan atau dekubitus, luka pascaoperasi, luka kanker, luka bakar, luka pascaamputasi, luka akibat kecelakaan, serta layanan home care. Mitra juga melayani khitan. Pasien dapat mengetahui layanan melalui rujukan maupun pencarian informasi secara daring.
Sebelum website dikembangkan, informasi mengenai profil, jenis layanan, dan cara menghubungi mitra belum tersaji dalam satu media digital yang terstruktur. Calon pasien perlu memperoleh informasi dari kanal berbeda atau menghubungi klinik secara langsung untuk menanyakan layanan dan reservasi.
Berdasarkan kondisi tersebut, kelompok mengembangkan website publik sebagai pusat informasi Rumah Luka Mojosari. Website menyediakan profil, layanan, testimoni, lokasi dan kontak, serta formulir reservasi yang meneruskan data ke WhatsApp klinik. Website juga memiliki halaman admin untuk membantu pengelolaan informasi layanan.
Permasalahan yang ingin dibantu:
Informasi profil dan layanan perlu disajikan secara terpusat dan mudah ditemukan.
Calon pasien membutuhkan informasi awal mengenai jenis layanan.
Alamat, kontak, jam operasional, dan lokasi perlu ditampilkan dengan jelas.
Calon pasien membutuhkan jalur praktis untuk mengajukan janji perawatan.
Mitra membutuhkan cara memperbarui daftar layanan melalui halaman admin tanpa mengubah kode website secara langsung.
---
2. Rancangan Struktur Data
Website menggunakan Firebase Authentication untuk autentikasi administrator dan Cloud Firestore untuk menyimpan data layanan.
2.1 Firebase Authentication
Akun administrator dikelola melalui Firebase Authentication dengan metode Email/Password. UID pengguna digunakan untuk mengidentifikasi akun administrator. Password tidak disimpan sebagai field biasa di Firestore.
2.2 Cloud Firestore
Struktur akhir yang disesuaikan dengan ruang lingkup website berfokus pada collection berikut:
Collection	Fungsi
`admins`	Menandai UID pengguna yang memiliki hak administrator.
`services`	Menyimpan daftar layanan yang ditampilkan pada halaman publik dan dikelola melalui halaman admin.
Dokumen pada `admins` menggunakan UID Firebase Authentication sebagai Document ID. Data tersebut digunakan dalam pemeriksaan hak akses administrator.
Collection `services` menyimpan data layanan. Field mengikuti kebutuhan tampilan dan pengelolaan layanan, antara lain nama layanan, deskripsi, informasi harga/daftar harga, urutan tampilan jika diperlukan, status aktif/nonaktif, serta data pendukung kartu layanan. Nama field dan tipe data harus mengikuti implementasi final pada `firebase/firestore.js` dan form admin.
Rancangan awal pernah membahas collection `categories`, `testimonials`, dan `location`, tetapi tidak seluruhnya dipertahankan pada ruang lingkup akhir.
2.3 Data yang tidak disimpan di Firestore
Lokasi dan kontak: ditampilkan secara statis karena alamat, nomor WhatsApp, dan jam operasional tidak dikelola melalui admin.
Testimoni: ditampilkan melalui widget Elfsight yang terhubung dengan Google Reviews, bukan melalui CRUD testimoni di Firestore.
Reservasi: formulir menyusun pesan dan meneruskan pengguna ke WhatsApp. Data reservasi tidak disimpan sebagai dokumen di Firestore.
2.4 Gambaran alur data
```text
Firebase Authentication
        |
        | UID pengguna
        v
Firestore: admins
        |
        | pemeriksaan hak admin
        v
Halaman Admin
        |
        | CRUD layanan
        v
Firestore: services
        |
        | dibaca website publik
        v
Halaman Layanan dan pilihan layanan Reservasi

Halaman Lokasi  --> informasi statis
Halaman Testimoni --> Elfsight / Google Reviews
Form Reservasi --> WhatsApp klinik
```
---
3. Keputusan Desain dan Alasannya
Keputusan: Reservasi diteruskan ke WhatsApp, bukan disimpan sebagai data reservasi di Firestore
Kelompok memilih agar formulir reservasi mengarahkan pengguna ke WhatsApp klinik dengan pesan yang disusun otomatis berdasarkan input formulir.
Alasan:
Alur ini sesuai dengan cara komunikasi dan konfirmasi yang digunakan mitra.
Pihak klinik dapat menerima permintaan secara langsung melalui kanal komunikasi yang sudah digunakan.
Kelompok tidak perlu membangun sistem penyimpanan, pemantauan status, dan pengelolaan antrean reservasi yang lebih kompleks.
Data pasien tidak perlu disimpan sebagai data reservasi baru di database website.
Dengan keputusan ini, pengiriman formulir belum berarti reservasi telah terkonfirmasi. Pengguna tetap perlu memperoleh balasan atau konfirmasi dari pihak klinik melalui WhatsApp.
---
4. Bug dan Kendala yang Ditemui
4.1 Gambar layanan tidak tampil
Kendala: Gambar pada kartu layanan tidak muncul karena aset gambar yang dirujuk tidak tersedia atau jalur aset tidak sesuai.
Penyelesaian:
Memeriksa referensi gambar pada HTML yang dihasilkan JavaScript.
Memastikan file aset tersedia di folder yang benar.
Menambahkan aset placeholder yang diperlukan.
Menyesuaikan CSS gambar agar memenuhi lebar kartu dan memiliki ukuran konsisten.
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
4.2 Area hover navigasi terlalu besar dan berdekatan
Kendala: Area hover pada tautan navigasi terlalu lebar sehingga elemen navigasi yang berdekatan terasa berhimpitan.
Penyelesaian: Padding diperkecil, margin antar-tautan ditambahkan, dan transition digunakan agar perubahan hover tetap halus.
```css
nav a {
    display: block;
    padding: 7px 12px;
    margin: 4px 0;
    border-radius: 7px;
    transition: background-color .18s, color .18s;
}
```
4.3 Sticky header tidak bekerja sesuai harapan
Kendala: Penerapan `position: sticky` langsung pada elemen header yang dimuat melalui komponen tidak membuat header tetap berada di bagian atas ketika halaman di-scroll.
Penyelesaian: Properti sticky dipindahkan ke wrapper tempat komponen header dimuat. Wrapper diberi `top: 0` dan `z-index`.
```css
#header {
    position: sticky;
    top: 0;
    z-index: 1000;
}
```
Pendekatan serupa diterapkan pada wrapper `#admin-header`. Pada CSS admin, animasi page-load menggunakan opacity tanpa transform agar tidak mengganggu perilaku sticky.
4.4 Halaman admin tertahan pada pemeriksaan akses
Kendala: Halaman admin berhenti pada pesan “Memeriksa akses admin...” karena script atau komponen tidak berhasil dimuat. Salah satu penyebab yang ditemukan adalah jalur file atau nama komponen yang tidak sesuai struktur folder.
Penyelesaian:
Memeriksa error 404 melalui browser Console.
Memastikan nama file komponen sesuai, termasuk `admin-navigation.html`.
Memperbaiki jalur pemanggilan script dan komponen berdasarkan root repository.
Menguji kembali proses pemuatan halaman admin dan autentikasi.
---
5. Alur Pengembangan dan Evaluasi
Mengidentifikasi kebutuhan mitra dan informasi yang perlu ditampilkan.
Menyusun rancangan halaman publik dan admin.
Mengimplementasikan tampilan menggunakan HTML, CSS, dan JavaScript.
Mengintegrasikan Firebase Authentication dan Cloud Firestore untuk pengelolaan layanan.
Mengintegrasikan Google Reviews melalui Elfsight, Google Maps Embed, dan reservasi melalui WhatsApp.
Menguji tampilan, responsivitas, fungsi layanan, autentikasi, dan navigasi.
Meminta mitra meninjau hasil website melalui video demonstrasi.
Mengumpulkan feedback mitra dan melakukan perbaikan.
Menjadwalkan Zoom Meeting untuk serah terima setelah hasil akhir disetujui mitra.
---
6. Validasi Sebelum Serah Terima
Nama layanan, deskripsi, dan harga sesuai informasi yang dikonfirmasi mitra.
Alamat, nomor WhatsApp, dan jam operasional sesuai kondisi aktual.
Link WhatsApp, Google Maps, dan widget testimoni berfungsi.
Hak akses admin dan pengelolaan layanan telah diuji.
Tidak ada kredensial rahasia atau password di repository.
Perubahan telah di-deploy ke Firebase Hosting dan diperiksa pada URL publik.
Feedback final mitra telah ditindaklanjuti sebelum serah terima.