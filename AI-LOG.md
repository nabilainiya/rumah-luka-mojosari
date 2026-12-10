AI-LOG — Website Rumah Luka Mojosari
Mata kuliah: Pemrograman Web (PWEB)  
Proyek: Website Rumah Luka Mojosari  
Alat AI: ChatGPT  
Teknologi: HTML, CSS, JavaScript, Firebase Authentication, Cloud Firestore, Firebase Hosting, Elfsight, dan WhatsApp
> Catatan: Dokumen ini menggabungkan catatan penggunaan AI Lia, Vincent, dan Nabila. Prompt yang tidak tersedia sebagai transkrip lengkap ditulis sebagai rekonstruksi/ringkasan, bukan kutipan persis. Kode AI merupakan bantuan; keputusan akhir, pengujian, penyesuaian, dan integrasi dilakukan anggota tim.
---
1. Kontribusi Lia — UI/UX dan halaman publik
1.1 Implementasi desain awal
Prompt (rekonstruksi): Membuat website Rumah Luka Mojosari berdasarkan desain/screenshot menggunakan HTML, CSS, dan JavaScript serta tampilan responsif dari ponsel hingga desktop.
Hasil AI: Rancangan Beranda, Profil, Layanan, Testimoni, Reservasi, dan Lokasi dengan aset lokal serta gaya hijau-teal.
Penggunaan/perbaikan: Desain dan aset dari anggota tim menjadi acuan. Tampilan diarahkan agar mengikuti desain yang disepakati. Halaman Lokasi dikembangkan sebagai halaman tambahan.
1.2 Reusable components
Prompt (rekonstruksi): Membuat header, footer, dan CTA reusable agar markup tidak berulang.
Hasil AI: Rekomendasi folder `components/`, `assets/`, `pages/`, `css/`, dan `js/`; salah satu alternatif menggunakan template string JavaScript.
Penggunaan/perbaikan: Pendekatan template string tidak dipertahankan sebagai pengganti komponen HTML terpisah. Versi akhir menggunakan komponen HTML dan loader `components.js`. Project dijalankan melalui server HTTP.
1.3 Google Reviews
Prompt (rekonstruksi): Mengintegrasikan Google Reviews menggunakan widget Elfsight.
Hasil AI: Penjelasan alternatif Places API dan cara memasang script Elfsight serta container widget pada `pages/testimoni.html`.
Penggunaan/perbaikan: Tim memilih Elfsight dan menggunakan snippet widget yang disiapkan. CRUD testimoni dan penyimpanan review di Firestore tidak digunakan. Pemuatan layanan eksternal perlu diuji pada website live.
1.4 Reservasi melalui WhatsApp
Prompt (rekonstruksi): Membuat data formulir reservasi otomatis menjadi isi pesan WhatsApp.
Hasil AI: Contoh handler submit, validasi, format tanggal Indonesia, dan URL `wa.me` dengan `encodeURIComponent()`.
Penggunaan/perbaikan: Reservasi mengarahkan pengguna ke WhatsApp, bukan menyimpan data ke database. Struktur akhir menggunakan `reservation-form`, `name`, `phone`, `date`, `time`, dan `service`.
1.5 Google Maps
Prompt (rekonstruksi): Menampilkan pratinjau Google Maps langsung pada halaman Lokasi.
Hasil AI: Google Maps Embed melalui iframe dan CSS container responsif.
Penggunaan/perbaikan: URL Google Maps milik mitra digunakan pada iframe.
1.6 Revisi UI, ikon, dan responsivitas
Prompt (rekonstruksi): Menyederhanakan judul, memperbaiki foto dan ikon, menyesuaikan dashboard admin, menyelaraskan ikon layanan, dan membuat layout responsif.
Hasil AI: Rekomendasi layout, media query, pemetaan ikon layanan, penyesuaian hero, footer, vector, dan card.
Penggunaan/perbaikan: Anggota tim menyediakan aset dan mengarahkan revisi berdasarkan hasil visual. Tidak semua patch AI dipakai; preferensi desain terakhir menggantikan usulan sebelumnya.
1.7 Bug gambar layanan dan navigasi
Prompt (rekonstruksi): Memperbaiki gambar layanan yang tidak tampil dan area hover navigasi yang terlalu besar.
Hasil AI: Penambahan aset placeholder, penyesuaian CSS gambar, pengurangan padding, dan penambahan margin/transition tautan.
Penggunaan/perbaikan: Perubahan diterapkan pada `css/style.css` dan aset terkait.
---
2. Kontribusi Vincent — Firebase dan backend
2.1 Konfigurasi Firebase
Prompt: Meminta panduan konfigurasi Firebase setelah Authentication dan rancangan database awal.
Hasil AI: Langkah mendaftarkan Web App, konfigurasi SDK, mengaktifkan Firestore, menguji koneksi, rancangan collection, contoh dokumen, dan draf Security Rules.
Penggunaan/perbaikan: Digunakan sebagai panduan awal konfigurasi Firebase, rancangan collection, dan `firestore.rules`.
2.2 Collection dan dokumen pertama
Prompt: Menanyakan cara membuat struktur di konsol Firestore yang menampilkan “Start a collection”, arti slug, dan tipe data number.
Hasil AI: Collection muncul setelah memiliki dokumen; slug adalah nama singkat ramah-URL; angka dibedakan menjadi `int64` dan `double`.
Penggunaan/perbaikan: Menjadi panduan pengisian collection dan dokumen melalui Firebase Console.
2.3 Uji koneksi Firestore (`test.html` dan `test.js`)
Prompt: Menanyakan cara menguji koneksi dan melaporkan halaman tertahan pada “Memuat...”.
Hasil AI: Contoh halaman uji yang membaca collection `services` dan diagnosis lokasi file/jalur import.
Penggunaan/perbaikan: Lokasi file uji dan jalur import diperbaiki. Pesan “Error loading the Firebase SDK” dari template Firebase Hosting dibedakan dari masalah koneksi Firestore. Hasil uji yang dicatat: “Terhubung. Jumlah dokumen: 0”, lalu daftar layanan setelah data diisi.
2.4 TASK 02 dan komentar GitHub
Prompt: Meminta penjelasan poin task Web App, konfigurasi, akses tim, kepemilikan project, dan komentar progres GitHub.
Hasil AI: Pemetaan poin task ke langkah Firebase Console dan draf komentar checklist.
Penggunaan/perbaikan: Checklist menjadi acuan progres. Poin yang belum terbukti dibiarkan belum selesai.
2.5 Konfigurasi SDK dan CDN
Prompt: Menanyakan apakah kode npm dari Firebase Console dapat digunakan dan cara mengecek versi SDK.
Hasil AI: Penjelasan bahwa kode npm tidak langsung digunakan pada HTML biasa tanpa bundler; diberikan contoh CDN 13.4.0 dan penyesuaian `firebase.json`.
Penggunaan/perbaikan: Digunakan sebagai dasar `firebase/firebase-config.js` dan `firebase.json`; versi SDK perlu diselaraskan dengan project final.
2.6 Git dan integrasi SDK
Prompt: Menanyakan cara push hanya folder `firebase/`, melaporkan `pathspec did not match`, dan meminta koreksi `.gitignore`.
Hasil AI: Diagnosis bahwa terminal berada di folder repo berbeda; langkah clone, branch, `git add`, commit, push, Pull Request; pola file rahasia dan `.env` pada `.gitignore`.
Penggunaan/perbaikan: Langkah Git disesuaikan dengan lokasi repository dan `.gitignore` diperbarui.
2.7 Integrasi Firebase Web SDK
Prompt: Meminta penyelesaian task `firebase/firebase-config.js`, `auth.js`, dan `firestore.js`.
Hasil AI: Pemecahan konfigurasi menjadi modul yang saling mengimpor serta contoh `test.html` dan `test.js`.
Penggunaan/perbaikan: Struktur modul menjadi dasar integrasi Firebase.
2.8 Skema Firestore dan pengisian data
Prompt: Meminta isi collection beserta field, tipe, format, contoh dokumen; kemudian menanyakan penambahan dokumen kedua, array `hours`, dan tombol Save yang tidak aktif.
Hasil AI: Rancangan awal `services`, `testimonials`, `location`, `admins`; contoh field, format camelCase, harga angka, nomor WhatsApp format internasional; penjelasan Add document/Add field, map dalam array, dan validasi input.
Penggunaan/perbaikan: Skema disesuaikan dengan ruang lingkup akhir. Admin difokuskan pada layanan, lokasi statis, dan testimoni memakai Elfsight.
2.9 Uji fungsi baca dan error import
Prompt: Menanyakan cara menguji `getLocation` dan `getTestimonials`, lalu melaporkan `Identifier 'collection' has already been declared`.
Hasil AI: Diagnosis import ganda pada `firestore.js` dan penggabungan import.
Penggunaan/perbaikan: Baris import diperbaiki. Fungsi yang tidak masuk ruang lingkup akhir tidak dipertahankan.
2.10 Firestore Security Rules
Prompt: Meminta pembuatan, deployment, dan pengujian rules untuk baca publik dan tulis hanya admin.
Hasil AI: Contoh `firestore.rules` dengan `isAdmin()`, validasi data, aturan per collection, aturan tolak-semua, perintah deploy, dan skenario Rules Playground.
Penggunaan/perbaikan: Rules diuji melalui Playground. Hasil yang dicatat: deployment menampilkan “released rules” dan `get location/main` tanpa login diizinkan pada rancangan saat itu. Operasi create memerlukan isi dokumen dan ID valid.
2.11 Akun administrator
Prompt: Meminta panduan membuat akun admin dan integrasi autentikasi pada `admin/login.html`.
Hasil AI: Langkah membuat akun Email/Password, menambah dokumen `admins/<UID>`, fungsi `requireAdmin()`, `admin/login.js`, dan prosedur serah terima akses aman.
Penggunaan/perbaikan: Digunakan pada `firebase/auth.js` dan `admin/login.js`. Uji yang dicatat: login admin berhasil dan halaman Kelola Layanan terbuka. Password tidak dibagikan; akses dapat diserahkan melalui reset password.
2.12 Halaman admin dan debugging
Prompt: Meminta halaman kelola layanan/lokasi dan melaporkan admin tertahan pada “Memeriksa akses admin...”.
Hasil AI: Contoh CRUD layanan/lokasi, komponen header/navigasi, CSS admin, serta diagnosis script 404, salah nama `admin-navigation.html`, dan jalur komponen.
Penggunaan/perbaikan: Pengelolaan lokasi tidak dipakai karena alamat, jam, dan nomor telepon statis. Nama file dan jalur pemanggilan diperiksa sesuai struktur folder. Admin akhir difokuskan pada layanan.
2.13 Penyelarasan skema dengan diagram ER
Prompt: Meminta pemetaan diagram ER admin, kategori, layanan, dan harga_layanan ke Firestore serta pemeriksaan ZIP.
Hasil AI: Pemetaan `kategori` menjadi `categories`, `layanan` menjadi `services`, dan `harga_layanan` menjadi array `prices`; password admin dikelola Authentication, bukan disimpan sebagai password di Firestore.
Penggunaan/perbaikan: Contoh perubahan diberikan pada `firebase/firestore.js`, `firestore.rules`, `admin/layanan.html`, dan `js/admin-layanan.js`. Ketidaksamaan versi SDK pada ZIP juga ditemukan dan perlu diselaraskan.
2.14 Deployment dan update Hosting
Prompt: Meminta panduan deployment Firebase Hosting, akses halaman admin, dan cara memperbarui website setelah deploy.
Hasil AI: Panduan Node.js, Firebase CLI, `firebase login`, `firebase init hosting`, `firebase deploy --only hosting`, serta penjelasan satu domain dengan path user/admin berbeda.
Penggunaan/perbaikan: Project menggunakan multi-page; konfigurasi ZIP yang dicatat menggunakan `public: "."`, dan halaman admin berada pada `/admin/login.html`. Keberhasilan deployment harus dikonfirmasi melalui Firebase Console/CLI.
---
3. Kontribusi Nabila — Project Lead, homepage, UI polish, dan SEO
3.1 Homepage
Prompt (rekonstruksi): Membuat struktur homepage berdasarkan desain proyek dengan hero foto klinik, pengenalan profil, komitmen pelayanan, CTA reservasi, header, dan footer.
Hasil AI: Contoh struktur `index.html`, pembagian section, penggunaan aset lokal, stylesheet, dan JavaScript.
Penggunaan/perbaikan: Struktur homepage dikembangkan sesuai aset dan desain final. Nabila bertanggung jawab pada homepage serta penyesuaian layout dan integrasi komponen bersama.
3.2 Page-load animation
Prompt (rekonstruksi): Meminta animasi saat halaman pertama kali dimuat agar transisi lebih halus.
Hasil AI: Keyframes `pageFadeIn` dengan opacity dan pergeseran vertikal ringan.
Penggunaan/perbaikan: Diterapkan pada `style.css` dan `admin.css`. Pada admin, transform dihilangkan dan animasi hanya menggunakan opacity agar tidak mengganggu sticky positioning.
3.3 Hover effect kartu layanan
Prompt (rekonstruksi): Meminta interaksi sederhana saat kursor diarahkan ke pilihan layanan.
Hasil AI: Transition, transform, dan shadow pada `.service-card`.
Penggunaan/perbaikan: Efek lift diterapkan dengan `translateY(-8px)`, sedikit scale, dan shadow. Styling dasar kartu tetap dipertahankan.
3.4 Sticky header publik dan admin
Prompt (rekonstruksi): Meminta header tetap terlihat ketika halaman di-scroll.
Hasil AI: Penyesuaian `position: sticky`, `top`, dan `z-index`.
Penggunaan/perbaikan: Sticky diterapkan pada wrapper `#header` dan `#admin-header`, bukan hanya elemen header di dalamnya, karena penerapan pada elemen header saja belum bekerja.
3.5 Audit SEO dasar
Prompt (rekonstruksi): Meminta audit page title, meta description, alt text, dan preview image pada halaman publik.
Hasil AI: Penjelasan `<title>`, `<meta name="description">`, atribut `alt`, dan Open Graph (`og:title`, `og:description`, `og:image`, `og:url`, `og:type`).
Penggunaan/perbaikan: Title yang sudah ada dipertahankan. Meta description unik dan Open Graph disiapkan untuk halaman publik. Gambar informatif diberi alt deskriptif, sedangkan ikon dekoratif dapat memakai `alt=""`. URL preview harus mengarah ke aset publik yang benar.
3.6 Google Search Console
Prompt (rekonstruksi): Menanyakan mengapa website yang sudah deploy belum muncul di Google Search dan cara memulai verifikasi.
Hasil AI: Penjelasan bahwa deployment tidak otomatis berarti terindeks; panduan URL Prefix property, HTML tag verification, redeploy, URL Inspection, dan Request Indexing.
Penggunaan/perbaikan: Meta tag verifikasi ditambahkan ke `<head>` homepage. Redeployment dikoordinasikan dengan penanggung jawab Firebase. Verifikasi baru dapat dilanjutkan setelah tag tersedia pada website live.
---
4. Ringkasan penggunaan AI dan keputusan tim
AI digunakan sebagai pendamping untuk penjelasan, rancangan, contoh kode, debugging, dan dokumentasi.
Anggota tim menentukan kebutuhan mitra, ruang lingkup, desain akhir, struktur file, dan kode yang dipertahankan.
Ruang lingkup admin akhir difokuskan pada pengelolaan layanan. Informasi lokasi bersifat statis, testimoni memakai Elfsight, dan reservasi diteruskan ke WhatsApp.
Saran AI yang tidak sesuai desain atau ruang lingkup tidak diterapkan begitu saja.