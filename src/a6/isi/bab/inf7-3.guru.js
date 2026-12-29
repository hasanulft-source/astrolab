// Informatika VII, Bab 3: bekal mengajar tiap pertemuan dan paket tugas T1–T4. Hanya diunduh aplikasi guru.
// Paketnya ditulis di uji/tulis-paket-inf3.py. Kunci kasus dan kode gembok tetap di Panduan Kepala Biro, tidak di sini.
import paket from './inf7-3.tugas.json';

const bekal = [
  {
    perangkat: 'Kasus 01, 3 JP', siapkan: 'Berkas kasus tiap tim, kartu peran, papan bintang',
    inti: 'Data baru dicatat, informasi sudah diolah, pengetahuan sudah dipakai untuk memutuskan.',
    alur: [['Pemantik', '10 menit', 'Tulis lima angka di papan tanpa keterangan. Minta siswa menebak artinya, lalu buka langkah 1 di Astrolab.'], ['Konsep', '20 menit', 'Alat pengolah data di proyektor. Satu siswa memilih cara mengolah, kelas menyusun kalimatnya.'], ['Kasus 01', '65 menit', 'Tim mengisi tabel stok, menghitung, lalu mencari bukti penjelasnya. Ingatkan: jangan menuduh sebelum datanya selesai.'], ['Laporan', '15 menit', 'Dua tim membacakan kesimpulan beserta angkanya.'], ['Penutup', '10 menit', 'Pilah enam contoh di Astrolab, lalu latihan pertemuan 1 di rumah.']],
    miskonsepsi: [['Semua angka itu informasi.', 'Tulis "35" di papan. Tanya: umur, harga, atau suhu? Tanpa keterangan, masih data.'], ['Rata-rata menjadi pembagi saat menghitung persen.', 'Tanya: persen dari apa? Pembaginya jumlah seluruhnya.'], ['Pengetahuan berarti hafalan.', 'Tunjukkan bahwa pengetahuan dipakai untuk memutuskan, misalnya menambah stok.']],
    tanya: [['Kalau datanya salah, informasinya bagaimana?', 'Ikut salah. Karena itu data diperiksa sebelum diolah.'], ['Foto termasuk data?', 'Ya. Foto, suara, dan jawaban angket juga data.'], ['Kenapa harus dipersenkan?', 'Supaya adil dibandingkan kalau jumlah seluruhnya berbeda.']],
    atas: 'Kumpulkan data dari sepuluh teman, lalu tulis tiga informasi dan satu keputusan.', bawah: 'Beri tabel yang kolom pengurangannya sudah dicontohkan untuk satu hari.'
  },
  {
    perangkat: 'Kasus 02, 3 JP', siapkan: 'Berkas kasus, stabilo dua warna, HP hanya untuk alat di Astrolab',
    inti: 'Mesin pencari menjelajah, mencatat, lalu mengurutkan. Operator membuat hasilnya lebih sedikit dan lebih tepat.',
    alur: [['Pemantik', '10 menit', 'Berlomba menemukan satu kata di buku: membaca semua halaman melawan memakai daftar indeks.'], ['Cara kerja', '20 menit', 'Alat perayap di proyektor sampai siswa sadar halaman tanpa tautan tidak pernah ditemukan.'], ['Kasus 02', '65 menit', 'Siswa menjadi mesin pencari manusia. Satu warna stabilo untuk tiap operator.'], ['Coba sendiri', '15 menit', 'Mesin pencari mini di Astrolab, tantangannya memakai tiga operator.'], ['Penutup', '10 menit', 'Hitung persen yang tersisa. Terbitkan T1.']],
    miskonsepsi: [['Mesin pencari membaca seluruh internet saat kita mengetik.', 'Bandingkan dengan katalog perpustakaan. Yang dibaca katalognya.'], ['Makin banyak hasil makin bagus.', 'Tanya: berapa halaman yang sanggup kamu baca?'], ['Operator boleh diberi spasi.', 'Tunjukkan dua pencarian, dengan dan tanpa spasi sesudah titik dua.']],
    tanya: [['Kenapa hasil pencarianku berbeda dengan teman?', 'Mesin pencari memperhitungkan lokasi, bahasa, dan riwayat pencarian.'], ['Apakah semua mesin pencari memakai operator yang sama?', 'Tanda kutip, minus, dan site: umumnya sama. Yang lain bisa berbeda.'], ['Bertanya ke AI sama dengan mencari?', 'Tidak. AI menyusun jawaban dan bisa keliru, jadi sumbernya tetap harus diperiksa.']],
    atas: 'Susun satu kata kunci dengan empat operator untuk topik pilihan sendiri, lalu jelaskan guna tiap bagiannya.', bawah: 'Kerjakan satu operator dulu sampai lancar, baru digabung.'
  },
  {
    perangkat: 'Kasus 03, 3 JP', siapkan: 'Berkas kasus, tabel aturan CRAAP yang ditempel di papan',
    inti: 'Sumber dinilai dari kebaruan, kesesuaian, penulis, bukti, dan tujuan. Skor tinggi belum tentu cocok dengan pertanyaannya.',
    alur: [['Pemantik', '10 menit', 'Bacakan "laut asin karena paus menangis". Tanya: bagaimana kita tahu ini salah?'], ['Contoh bersama', '20 menit', 'Nilai blog di Astrolab bersama kelas, sebutkan alasan tiap skor.'], ['Kasus 03', '60 menit', 'Tiap anggota memeriksa satu saksi, lalu dicocokkan di dalam tim.'], ['Debat skor', '20 menit', 'Dua tim yang skornya berbeda menjelaskan alasannya memakai tabel aturan.'], ['Penutup', '10 menit', 'Tekankan membaca lateral: buka tab baru.']],
    miskonsepsi: [['Situs go.id pasti benar dan com pasti salah.', 'Akhiran hanya petunjuk. Keduanya tetap diperiksa dengan lima pertanyaan.'], ['Hasil pertama di mesin pencari pasti yang terbaik.', 'Ingatkan tanda "Bersponsor" dari pertemuan lalu.'], ['Skor total tertinggi selalu dipakai.', 'Cek kesesuaiannya dulu. Skor 0 di sana berarti cari yang lain.']],
    tanya: [['Bagaimana kalau penulisnya ahli, tetapi di bidang lain?', 'Beri skor 1. Namanya jelas, keahliannya tidak sesuai.'], ['Wikipedia dapat skor berapa?', 'Biasanya bukti dan kesesuaiannya baik, penulisnya beragam. Pakai rujukan di bawahnya.'], ['Kalau tidak ada tanggalnya?', 'Kebaruannya tidak bisa dipastikan, jadi beri skor 0.']],
    atas: 'Nilai dua sumber sungguhan untuk tugas mata pelajaran lain, lalu bandingkan skornya dengan teman.', bawah: 'Nilai satu kriteria untuk semua sumber dulu, baru pindah ke kriteria berikutnya.'
  },
  {
    perangkat: 'Kasus 04, 3 JP', siapkan: 'Berkas kasus, contoh pesan berantai yang sudah disamarkan',
    inti: 'Fakta bisa dibuktikan, opini adalah pendapat, hoaks adalah kabar bohong yang menyamar sebagai fakta. Tahan dulu sebelum menyebarkan.',
    alur: [['Pemantik', '10 menit', 'Tunjukkan pesan kantin di Astrolab. Angkat tangan: siapa yang akan meneruskannya?'], ['Konsep', '20 menit', 'Pilah pernyataan bersama. Minta bukti untuk tiap jawaban.'], ['Kasus 04', '65 menit', 'Tim mencocokkan pesan dengan kalender dan situs sekolah, lalu menghitung kejanggalan suratnya.'], ['Balasan', '15 menit', 'Tiap tim menulis satu balasan yang sopan. Pilih yang paling meyakinkan.'], ['Penutup', '10 menit', 'Hitung penyebaran 4, 16, 64. Terbitkan T2.']],
    miskonsepsi: [['Opini sama dengan hoaks.', 'Beri contoh selera makanan. Berbeda pendapat bukan berbohong.'], ['Kabar dari keluarga pasti benar.', 'Yang diperiksa kabarnya, bukan orangnya.'], ['Foto asli berarti kabarnya asli.', 'Foto lama bisa dipasang pada kejadian baru.']],
    tanya: [['Apa hukumannya menyebarkan hoaks?', 'Ada aturan hukumnya. Untuk siswa, tekankan akibatnya bagi orang lain dan cara memperbaikinya.'], ['Bagaimana cara mengecek foto?', 'Pakai pencarian gambar, lalu lihat kapan fotonya muncul pertama kali.'], ['Media pers pernah salah juga?', 'Pernah. Bedanya, ada penanggung jawab dan kewajiban meralat.']],
    atas: 'Buat poster lima langkah cek kabar untuk orang tua, dengan bahasa yang mereka pakai.', bawah: 'Sediakan kartu bukti yang sudah dipotong, siswa tinggal memasangkannya dengan pernyataan.'
  },
  {
    perangkat: 'Kasus 05, 3 JP', siapkan: 'Berkas kasus, contoh lembar lisensi, laptop guru untuk menunjukkan folder',
    inti: 'Karya di internet tetap milik pembuatnya. Dua pertanyaan menentukan lisensinya: dijual atau tidak, diubah atau tidak.',
    alur: [['Pemantik', '10 menit', 'Tunjukkan gambar siswa (dengan izin) dan tanya: bagaimana kalau dijual orang lain?'], ['Kamus lisensi', '20 menit', 'Alat lisensi di proyektor. Ubah dua saklarnya, siswa menebak kotak mana yang menjadi merah.'], ['Kasus 05', '60 menit', 'Periksa gambar poster, tulis sumbernya, dan rapikan nama berkasnya.'], ['Rapikan folder', '20 menit', 'Tunjukkan folder yang berantakan, siswa menyebut nama baru untuk tiap berkas.'], ['Penutup', '10 menit', 'Terbitkan T3, lalu T4 sebagai persiapan Ujian Pangkat I.']],
    miskonsepsi: [['Kalau untuk sekolah, bebas ambil apa saja.', 'Nama pembuatnya tetap ditulis, dan ND tetap melarang mengubah.'], ['"Sumber: Google" sudah cukup.', 'Google hanya penunjuk jalan. Buka halaman aslinya.'], ['Mengecilkan atau memotong bukan mengubah.', 'Memotong menghasilkan karya ubahan. Menampilkan lebih kecil tanpa memotong umumnya tidak.']],
    tanya: [['Bagaimana kalau pembuatnya tidak diketahui?', 'Jangan dipakai. Cari gambar lain yang lisensinya jelas.'], ['Gambar buatan AI milik siapa?', 'Aturannya masih berkembang. Biasakan menulis bahwa gambarnya dibuat dengan AI.'], ['Boleh memakai logo sekolah?', 'Untuk kegiatan sekolah boleh, dengan izin sekolah.']],
    atas: 'Buat satu poster dengan tiga gambar berlisensi berbeda, lengkap dengan sumbernya.', bawah: 'Pakai dua pertanyaan saja: dijual? diubah? Lalu cocokkan dengan NC dan ND.'
  }
];
export default { id: 'inf7-3', bekal, paket };
