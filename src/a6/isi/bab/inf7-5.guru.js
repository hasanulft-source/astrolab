// Informatika VII, Bab 5: bekal mengajar tiap pertemuan dan paket tugas T1–T4. Hanya diunduh aplikasi guru.
// Paketnya ditulis di uji/tulis-paket-inf5.py.
import paket from './inf7-5.tugas.json';

const bekal = [
  {
    perangkat: 'Anchor 5.1, LKPD 5.1, 3 JP', siapkan: 'Komputer lab, satu unit bekas yang casingnya bisa dibuka',
    inti: 'Data masuk, diolah, lalu keluar. RAM sementara, penyimpanan tetap.',
    alur: [['Pemantik', '10 menit', 'Cabut kabel monitor. Tanya: komputernya mati atau tidak?'], ['Rakit', '20 menit', 'Alat rakit di Astrolab, mulai dari kosong.'], ['LKPD 5.1', '55 menit', 'Mendata perangkat di lab dan mengelompokkannya.'], ['Lunak', '20 menit', 'Pilah perangkat keras dan lunak, lalu cari sistem operasi di komputer lab.'], ['Penutup', '15 menit', 'Siswa menjelaskan RAM dan SSD dengan perumpamaan sendiri.']],
    miskonsepsi: [['Monitor adalah komputernya.', 'Komputer tetap bekerja tanpa monitor.'], ['Memori dan penyimpanan itu sama.', 'Matikan komputer sebelum menyimpan ketikan satu kata.'], ['Ikon di layar adalah perangkat keras.', 'Tanya: bisa dipegang tidak?']],
    tanya: [['HP punya prosesor juga?', 'Punya, juga RAM dan penyimpanan. Bentuknya saja yang menyatu.'], ['Boleh membuka casing sendiri?', 'Hanya unit bekas yang kabel listriknya sudah dicabut, dan didampingi guru.']],
    atas: 'Bandingkan dua laptop untuk dua keperluan berbeda, dan jelaskan pilihannya.', bawah: 'Tempelkan label pada perangkat asli sebelum mengisi tabel.'
  },
  {
    perangkat: 'LKPD 5.2, 3 JP', siapkan: 'Komputer lab, berkas latihan yang berantakan',
    inti: 'Berkas yang baik punya nama jelas dan satu tempat. Ukurannya dihitung dengan 1.024.',
    alur: [['Pemantik', '10 menit', 'Adu cepat mencari satu berkas di folder yang berantakan.'], ['Pohon folder', '20 menit', 'Alat di Astrolab. Bahas akibat salin tanpa menghapus.'], ['LKPD 5.2', '55 menit', 'Membuat folder, menyalin, memindahkan, mengganti nama.'], ['Ukuran', '25 menit', 'Hitung berapa foto yang muat di flash disk.'], ['Penutup', '10 menit', 'Cek ekstensi lima berkas.']],
    miskonsepsi: [['Mengganti ekstensi mengubah jenis berkas.', 'Ganti .jpg menjadi .mp4, lalu coba buka.'], ['1 GB = 1.000 MB.', 'Itu ukuran pabrik. Di pelajaran ini kita memakai 1.024.'], ['Menyalin sama dengan memindahkan.', 'Hitung berkasnya sebelum dan sesudah.']],
    tanya: [['Ekstensinya tidak terlihat?', 'Nyalakan File name extensions di menu View File Explorer.'], ['Sudah dikosongkan dari Recycle Bin, bisa kembali?', 'Belum tentu. Karena itu cadangkan.']],
    atas: 'Rancang susunan folder untuk satu tahun, lengkap dengan aturan namanya.', bawah: 'Peragakan dengan map dan kertas sungguhan.'
  },
  {
    perangkat: 'Anchor 5.3, 3 JP', siapkan: 'Pengolah kata, satu paragraf untuk diketik',
    inti: 'Aplikasi yang memindahkan baris, penulis yang mengatur paragraf.',
    alur: [['Pemantik', '10 menit', 'Tunjukkan dokumen berisi Enter di tiap baris, lalu ubah ukuran hurufnya.'], ['Betulkan', '15 menit', 'Alat di Astrolab.'], ['Mengetik', '45 menit', 'Ketik satu paragraf, format, dan simpan dengan nama yang jelas.'], ['Kecepatan', '25 menit', 'Ukur kata per menit tiga kali, hitung rata-ratanya.'], ['Penutup', '25 menit', 'Tukar tempat duduk dan periksa dokumen teman.']],
    miskonsepsi: [['Spasi dipakai untuk menengahkan judul.', 'Pakai perataan tengah.'], ['Simpan dan Simpan Sebagai sama.', 'Bandingkan isi kedua berkasnya.'], ['Makin banyak jenis huruf makin menarik.', 'Minta teman membacanya dari jarak satu meter.']],
    tanya: [['Boleh memakai Google Docs?', 'Boleh. Tombol pintasannya hampir sama.'], ['Kenapa ada garis merah di bawah kata?', 'Aplikasinya tidak mengenal kata itu. Periksa ejaan atau bahasanya.']],
    atas: 'Pakai gaya Heading supaya daftar isi bisa dibuat otomatis.', bawah: 'Beri kartu pintasan di samping keyboard.'
  },
  {
    perangkat: 'Anchor 5.4, LKPD 5.4, 3 JP', siapkan: 'Foto milik siswa atau yang bebas dipakai',
    inti: 'Tabel menata data, dan gambar diubah ukurannya dengan perbandingan yang tetap.',
    alur: [['Pemantik', '10 menit', 'Tarik foto dari sisinya di proyektor. Apa yang salah?'], ['Hitung', '20 menit', 'Tinggi baru dari perbandingan lebar.'], ['LKPD 5.4', '65 menit', 'Paragraf, daftar, tabel, dan gambar.'], ['Periksa', '15 menit', 'Pasangan memeriksa keterangan dan sumber gambar.'], ['Penutup', '10 menit', 'Terbitkan T1.']],
    miskonsepsi: [['Gambar apa pun di internet boleh dipakai.', 'Cari yang lisensinya mengizinkan, dan tulis sumbernya.'], ['Jarak antarbaris dibuat dengan Enter.', 'Pakai Line Spacing.'], ['Baris judul tidak dihitung.', 'Hitung semua baris yang tergambar.']],
    tanya: [['Gambarnya melompat ke halaman lain?', 'Ruangnya tidak cukup. Kecilkan atau ubah Wrap Text.'], ['Tabelnya terpotong dua halaman?', 'Pakai Repeat Header Rows supaya judulnya ikut.']],
    atas: 'Susun halaman dua kolom dengan gambar yang tepat selebar satu kolom.', bawah: 'Pakai gambar yang lebarnya dua kali atau setengahnya.'
  },
  {
    perangkat: 'LKPD 5.5, 3 JP', siapkan: 'Contoh surat undangan sekolah, penggaris',
    inti: 'Susunan surat resmi membantu pembaca menemukan yang penting dengan cepat.',
    alur: [['Pemantik', '10 menit', 'Bagikan surat tanpa kop. Tebak pengirimnya.'], ['Ukur margin', '15 menit', 'Ukur surat asli dengan penggaris, lalu cocokkan dengan alat di Astrolab.'], ['Susun surat', '15 menit', 'Urutkan ketujuh bagiannya.'], ['LKPD 5.5', '65 menit', 'Membuat surat undangan lengkap.'], ['Penutup', '15 menit', 'Periksa dengan daftar cek di LKPD.']],
    miskonsepsi: [['Salam ditulis sebelum alamat tujuan.', 'Kita tahu siapa yang disapa dulu.'], ['Header harus diketik ulang di tiap halaman.', 'Isi sekali, lalu tambahkan halaman baru.'], ['Margin hanya hiasan.', 'Jepit kertasnya, lihat bagian yang tertutup.']],
    tanya: [['Boleh memakai kop sekolah asli?', 'Untuk latihan di LKPD boleh, asal tidak diedarkan dan tidak ditandatangani.'], ['Kertas F4 ada di Word?', 'Sering tidak ada. Isi ukurannya sendiri 21,5 cm × 33 cm.']],
    atas: 'Buat surat untuk 30 penerima dengan Mail Merge.', bawah: 'Beri potongan surat untuk disusun sebelum mengetik.'
  },
  {
    perangkat: 'Anchor 5.6, LKPD 5.6, 3 JP', siapkan: 'Proyektor, pengatur waktu',
    inti: 'Slide menolong penjelasan, bukan menggantikannya.',
    alur: [['Pemantik', '10 menit', 'Tayangkan slide penuh teks. Minta siswa di belakang membacanya.'], ['Betulkan', '15 menit', 'Alat di Astrolab.'], ['LKPD 5.6', '65 menit', 'Lima slide tentang pengenalan komputer.'], ['Uji tampil', '20 menit', 'Dua kelompok tampil dengan pengatur waktu.'], ['Penutup', '10 menit', 'Hitung kata di slide yang paling penuh.']],
    miskonsepsi: [['Slide banyak berarti presentasinya bagus.', 'Bagi waktunya. Berapa detik tiap slide?'], ['Membaca slide sama dengan presentasi.', 'Tutup slidenya sebentar dan minta menjelaskan.'], ['Aturan 6 × 6 tidak boleh dilanggar sama sekali.', 'Itu pedoman. Tabel kecil boleh sedikit lebih.']],
    tanya: [['Boleh memakai Canva?', 'Boleh. Aturan keterbacaannya sama.'], ['Bagaimana kalau gugup?', 'Berlatih tiga kali dengan pengatur waktu, dan hafalkan kalimat pembukanya.']],
    atas: 'Ringkas satu halaman bacaan menjadi satu slide.', bawah: 'Beri kerangka slide yang judulnya sudah ada.'
  },
  {
    perangkat: 'Anchor 5.7, 3 JP', siapkan: 'Presentasi dari pertemuan 6, proyektor',
    inti: 'Kontras dan keseragaman lebih penting daripada efek.',
    alur: [['Pemantik', '10 menit', 'Slide dengan efek berlebihan. Tanya: apa isi pesannya?'], ['Uji jarak', '20 menit', 'Baca slide dari 6 meter, catat yang tidak terbaca.'], ['Perbaiki', '50 menit', 'Terapkan satu tema, perbaiki kontras, tambahkan paling banyak dua animasi.'], ['Hitung efek', '15 menit', 'Berapa persen waktu yang habis untuk efek?'], ['Penutup', '25 menit', 'Tampilkan sebelum dan sesudah. Terbitkan T2.']],
    miskonsepsi: [['Transisi dan animasi sama.', 'Tanya: slidenya berganti atau bendanya bergerak?'], ['Warna cerah selalu menarik.', 'Kuning di putih tidak terbaca di proyektor.'], ['Sepuluh slide punya sepuluh perpindahan.', 'Gambar sepuluh titik dan hitung garis di antaranya.']],
    tanya: [['Berapa jenis huruf yang boleh?', 'Satu atau dua sudah cukup.'], ['Teman yang buta warna bagaimana?', 'Jangan membedakan hanya dengan merah dan hijau. Tambahkan tulisan atau bentuk.']],
    atas: 'Rancang tema sendiri dengan tiga warna dan jelaskan alasannya.', bawah: 'Pilih dari tiga pasangan warna yang sudah disediakan.'
  },
  {
    perangkat: 'LKPD 5.8, 3 JP', siapkan: 'Komputer dengan internet, daftar alamat rekaan di kertas',
    inti: 'Domain menunjukkan pemilik situs. https saja tidak cukup.',
    alur: [['Pemantik', '10 menit', 'Tulis dua alamat yang mirip di papan. Mana yang asli?'], ['Membaca alamat', '20 menit', 'Cari garis miring pertama, lalu baca ke kiri.'], ['Periksa', '15 menit', 'Alat di Astrolab. Alamat rekaan tidak perlu dibuka sungguhan.'], ['LKPD 5.8', '60 menit', 'Tab, penanda, dan menganalisis alamat resmi.'], ['Penutup', '15 menit', 'Keluar dari semua akun di komputer lab.']],
    miskonsepsi: [['https berarti jujur.', 'Penipu pun bisa memakai https.'], ['Kata bank di alamat berarti milik bank.', 'Yang menentukan bagian sebelum garis miring pertama.'], ['Hasil pencarian teratas paling aman.', 'Bisa saja iklan.']],
    tanya: [['Di mana gembok atau ikon keamanannya?', 'Di sebelah kiri alamat. Bentuknya berbeda di tiap peramban.'], ['Mode penyamaran membuat kita tidak terlihat?', 'Hanya riwayat di perangkat itu yang tidak disimpan.']],
    atas: 'Buat lima alamat rekaan untuk diuji teman, lengkap dengan kuncinya.', bawah: 'Warnai domainnya sebelum menentukan pemiliknya.'
  },
  {
    perangkat: 'LKPD 5.9, 3 JP', siapkan: 'Akun belajar.id atau akun yang disiapkan sekolah',
    inti: 'Surel yang baik bisa dipahami orang yang tidak mengenalmu.',
    alur: [['Pemantik', '10 menit', 'Tayangkan surel tanpa subjek dan nama. Apa yang bisa dilakukan penerimanya?'], ['Betulkan', '15 menit', 'Alat di Astrolab.'], ['LKPD 5.9', '65 menit', 'Menulis surel, memakai CC, dan melampirkan berkas.'], ['Hitung lampiran', '15 menit', 'Berapa berkas yang muat dalam 25 MB?'], ['Penutup', '15 menit', 'Cek folder Terkirim, lalu keluar dari akun.']],
    miskonsepsi: [['Subjek boleh kosong karena isinya jelas.', 'Tanya: bagaimana mencarinya bulan depan?'], ['BCC sama dengan CC.', 'Tampilkan kedua surel dari sisi penerima.'], ['Kirim ulang tiga kali supaya cepat dibaca.', 'Cukup sekali, lalu tunggu dengan wajar.']],
    tanya: [['Bisa membatalkan surel yang sudah terkirim?', 'Hanya beberapa detik sesudah menekan Kirim.'], ['Kalau tidak punya akun?', 'Pakai akun belajar.id dari sekolah atau berpasangan. Jangan membuat akun dengan umur palsu.']],
    atas: 'Tulis satu pesan yang sama untuk teman, guru, dan kepala sekolah.', bawah: 'Beri kerangka surel dengan bagian yang rumpang.'
  },
  {
    perangkat: 'LKPD 5.10, 3 JP', siapkan: 'Tali atau benang, kartu paket bernomor',
    inti: 'Data dikirim sebagai paket. Kecepatan dalam bit, ukuran berkas dalam byte.',
    alur: [['Pemantik', '10 menit', 'Wi-Fi menyala tetapi internet mati. Mengapa bisa?'], ['Peragaan', '20 menit', 'Siswa menjadi klien, router, dan server. Kirim kalimat dalam enam kartu, hilangkan satu.'], ['LKPD 5.10', '55 menit', 'Alat jaringan, alamat IP, dan hitungan kecepatan.'], ['Kirim paket', '20 menit', 'Alat di Astrolab: berapa Mbps untuk 100 MB dalam 16 detik?'], ['Penutup', '15 menit', 'Bandingkan alamat IP semeja.']],
    miskonsepsi: [['Wi-Fi adalah internet.', 'Cabut kabel internet dari router, Wi-Fi tetap ada.'], ['50 Mbps berarti 50 MB tiap detik.', 'Bagi 8 dulu.'], ['Datanya terbang utuh.', 'Peragaan kartu paket.']],
    tanya: [['Internet lewat satelit?', 'Bisa, tetapi sebagian besar data antarnegara lewat kabel di dasar laut.'], ['Kenapa kecepatan aslinya lebih rendah?', 'Dipakai bersama, jaraknya jauh, atau servernya sibuk.']],
    atas: 'Hitung kecepatan paling sedikit untuk 30 siswa yang menonton video bersamaan.', bawah: 'Pakai kecepatan kelipatan 8.'
  },
  {
    perangkat: 'LKPD Tambahan Biner dan ASCII, 3 JP', siapkan: 'Delapan kartu bertuliskan 128 sampai 1',
    inti: 'Semua data di komputer adalah deretan 0 dan 1, termasuk huruf.',
    alur: [['Pemantik', '10 menit', 'Delapan siswa memegang kartu nilai tempat. Berdiri berarti 1.'], ['Biner ke desimal', '25 menit', 'Alat lampu di Astrolab, lalu tiga soal di papan.'], ['Desimal ke biner', '25 menit', 'Bagi 2 dan baca sisanya dari bawah.'], ['Pesan rahasia', '40 menit', 'Tulis nama panggilan dalam ASCII, teman memecahkannya.'], ['Penutup', '20 menit', 'Terbitkan T3, lalu T4 untuk persiapan ulangan.']],
    miskonsepsi: [['10 dalam biner dibaca sepuluh.', 'Dibaca satu nol, dan nilainya 2.'], ['Sisanya dibaca dari atas.', 'Periksa kembali dengan menjumlahkan nilai tempatnya.'], ['Bit dan byte sama.', 'Satu byte berisi delapan bit.']],
    tanya: [['Kenapa mulai dari 65?', 'Nomor sebelumnya dipakai untuk angka, tanda baca, dan perintah.'], ['Kenapa 11111111 bernilai 255, bukan 256?', 'Karena hitungannya mulai dari 0. Ada 256 kemungkinan, dari 0 sampai 255.']],
    atas: 'Ubah kalimat berhuruf kecil, dengan a bernomor 97.', bawah: 'Mulai dengan empat kartu saja: 8, 4, 2, 1.'
  }
];
export default { id: 'inf7-5', bekal, paket };
