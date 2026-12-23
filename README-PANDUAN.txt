BELAJAR AL-QUR'AN — VERSI HTML MANDIRI UNTUK GITHUB PAGES (BISA OFFLINE)
Domain tujuan: https://mengaji.dedibae.my.id

Isi paket:
- index.html          : seluruh aplikasi (Beranda, Jalur Belajar 6 level,
  Hafalan Juz 30 + audio 4 qari, Dasar-Dasar Islam, pencatat shalat
  5 waktu, Murojaah, Catatan). Progres tiap pengunjung tersimpan di
  browser mereka sendiri. Teks Arab, transliterasi, dan terjemahan
  38 surah (Al-Fatihah + Juz 30) sudah tertanam di file ini.
- CNAME               : berisi mengaji.dedibae.my.id untuk custom domain.
- sw.js               : service worker mode offline. WAJIB sejajar dengan
  index.html di root repository, bukan di dalam folder.
- manifest.webmanifest: identitas aplikasi agar bisa dipasang ke layar
  utama HP/laptop (PWA).
- icon-192.png        : ikon aplikasi.
- icon-512.png        : ikon aplikasi ukuran besar.

CARA KERJA OFFLINE
- Pengunjung membuka situs sekali saat online; halaman dan font
  tersimpan otomatis di perangkatnya.
- Tombol "Offline & Audio" di kanan bawah membuka panel offline:
  * Pasang aplikasi ke layar utama (Android/Chrome: tombol pasang atau
    menu titik tiga; iPhone/iPad: Bagikan > Tambahkan ke Layar Utama).
  * Tombol "Unduh audio Juz 30" per qari menyimpan 571 file audio ayat
    (Al-Fatihah + Juz 30) ke perangkat. Ukurannya puluhan MB per qari,
    jadi sarankan unduh lewat Wi-Fi. Unduhan bisa dibatalkan dan
    dilanjutkan; audio yang pernah diputar juga tersimpan otomatis.
- Setelah itu aplikasi bisa dibuka dan audio diputar tanpa internet,
  termasuk mode pesawat.
- Catatan jujur: kunjungan pertama tetap butuh internet. Bila pengunjung
  membersihkan data browser atau penyimpanan perangkat penuh, cache
  offline bisa terhapus dan audio perlu diunduh ulang saat online.

LANGKAH UPLOAD KE GITHUB
1. Login GitHub, buat repository baru, misalnya bernama: mengaji
   Untuk GitHub Pages gratis, repository dibuat Public.
   (Bila repository sudah ada dari versi sebelumnya, cukup upload ulang
   keenam file di bawah ini untuk menimpa versi lama.)
2. Upload keenam file ini ke root repository:
   index.html, CNAME, sw.js, manifest.webmanifest,
   icon-192.png, icon-512.png
   (Add file > Upload files, seret semua file, lalu Commit changes).
   File README-PANDUAN.txt ini tidak perlu diupload.
   PENTING: jangan upload folder atau file zip-nya; index.html dan
   sw.js harus berada di root repository.
3. Buka Settings > Pages.
   Source: Deploy from a branch, branch main, folder / (root). Save.
4. Di kolom Custom domain isi: mengaji.dedibae.my.id lalu Save.
   Pemeriksaan DNS bisa gagal dulu sebelum langkah 5 selesai.

LANGKAH DNS
5. Di panel DNS tempat dedibae.my.id dikelola (registrar/hosting/Cloudflare):
   - Jika sudah ada record A/AAAA/CNAME bernama "mengaji", hapus dulu.
   - Jangan mengubah record edu dan survey.
   - Tambahkan record:
     Type : CNAME
     Name : mengaji
     Value: USERNAME.github.io  (ganti USERNAME dengan username GitHub Anda,
            bukan nama repository)
     TTL  : Auto / 3600
   - Jika memakai Cloudflare, atur status proxy record ini menjadi
     DNS only (awan abu-abu) agar sertifikat GitHub Pages bisa terbit.
6. Tunggu penyebaran DNS (beberapa menit sampai beberapa jam), kembali ke
   Settings > Pages, lalu centang Enforce HTTPS setelah tersedia.
   HTTPS wajib agar mode offline dan pemasangan aplikasi berfungsi.
7. Uji https://mengaji.dedibae.my.id:
   - Buka saat online, ketuk tombol "Offline & Audio", unduh audio
     Juz 30 satu qari sampai 571/571 ayat, lalu pasang aplikasinya.
   - Nyalakan mode pesawat, buka lagi aplikasinya dari layar utama,
     buka satu surah, dan putar audionya. Bila berbunyi, offline berhasil.
   - Tandai satu shalat, lalu refresh untuk memastikan progres tersimpan.

CATATAN
- Alamat tetap mengaji.dedibae.my.id karena aplikasi berjalan langsung
  di GitHub Pages, bukan redirect.
- Data progres lama di Space Muse tidak ikut pindah; versi web mulai
  dari nol di tiap perangkat/browser. Membersihkan data browser akan
  menghapus progres dan audio offline di perangkat itu.
- Untuk memperbarui aplikasi nanti, ganti index.html (dan sw.js bila
  berubah) di repository dengan versi baru; GitHub Pages
  menerbitkannya otomatis, dan pengunjung mendapat versi terbaru saat
  membuka situs dalam keadaan online.
