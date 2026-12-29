// Informatika VII, Bab 1: bekal mengajar tiap pertemuan dan paket tugas T1–T4. Hanya diunduh aplikasi guru.
// Paketnya ditulis di uji/tulis-paket-inf1.py.
import paket from './inf7-1.tugas.json';

const bekal = [
  {
    perangkat: 'Anchor 1.1, LKPD 1.1, 3 JP', siapkan: 'Kertas tempel, spidol, jam atau pengatur waktu',
    inti: 'Masalah besar dipecah sampai tiap bagian bisa langsung dikerjakan dan diperkirakan waktunya.',
    alur: [['Pemantik', '10 menit', 'Minta siswa "menyiapkan bazar" dalam satu kalimat. Tunjukkan betapa berbeda jawabannya.'], ['Konsep', '15 menit', 'Anchor 1.1, lalu beri tanda bagian mana yang masih terlalu besar.'], ['Alat bagi tugas', '15 menit', 'Berpasangan mencari pembagian 95 menit. Tanya: mengapa tidak bisa lebih cepat?'], ['LKPD 1.1', '60 menit', 'Tiap kelompok memecah satu masalah sampai dua lapis di kertas tempel.'], ['Penutup', '20 menit', 'Kelompok lain mencari bagian yang terlewat.']],
    miskonsepsi: [['Dekomposisi membuat masalahnya lebih sedikit.', 'Jumlahkan lagi waktunya. Totalnya tetap 190 menit.'], ['Makin banyak orang pasti makin cepat.', 'Tunjukkan bagian yang harus menunggu, seperti cat yang belum kering.'], ['Waktu bersama itu dijumlahkan.', 'Peragakan: dua siswa berdiri 10 dan 20 detik bersamaan. Selesai pada detik ke-20.']],
    tanya: [['Bagaimana kalau ada bagian yang lupa?', 'Wajar. Karena itu daftarnya diperiksa orang lain sebelum mulai.'], ['Apakah harus dibagi rata?', 'Yang dibuat seimbang waktunya, bukan banyak tugasnya.']],
    atas: 'Beri tugas yang saling menunggu, dan minta waktu tersingkatnya.', bawah: 'Mulai dari masalah tiga bagian dengan waktu kelipatan 10 menit.'
  },
  {
    perangkat: 'Anchor 1.2, 3 JP', siapkan: 'Korek api atau lidi 25 batang tiap kelompok',
    inti: 'Pola yang sudah diuji menghemat pekerjaan, karena yang belum terlihat bisa dihitung.',
    alur: [['Pemantik', '10 menit', 'Tepuk pola: tepuk, tepuk, jentik. Siswa melanjutkan sampai tepukan ke-20 tanpa menghitung semuanya.'], ['Susun lidi', '25 menit', 'Buat segitiga berjajar dan catat tabel banyak segitiga dan lidinya.'], ['Rumus', '20 menit', 'Temukan 3 + (n − 1) × 2 dari tabel, baru tulis rumus umumnya.'], ['Latihan', '45 menit', 'Deret angka dan hari dalam seminggu.'], ['Penutup', '20 menit', 'Siswa membuat satu deret untuk ditebak temannya.']],
    miskonsepsi: [['Suku ke-n dihitung n × beda.', 'Cek dengan suku pertama: belum ditambah apa-apa.'], ['Dua data sudah cukup untuk menyimpulkan pola.', 'Lanjutkan 2, 4 dengan dua cara: 6 dan 8.'], ['Pola hanya ada di angka.', 'Tunjukkan motif Pinto Aceh atau anyaman tikar.']],
    tanya: [['Kalau deretnya dikali, bukan ditambah?', 'Itu juga pola, tetapi rumus yang ini tidak berlaku. Cukup dilanjutkan satu per satu.'], ['Kapan pola bisa salah?', 'Kalau keadaannya berubah. Karena itu perkiraan selalu diperiksa lagi.']],
    atas: 'Cari rumus lidi untuk persegi berjajar, lalu bandingkan dengan segitiga.', bawah: 'Boleh memakai tabel dan melanjutkannya satu per satu.'
  },
  {
    perangkat: 'Anchor 1.3, LKPD 1.3, 3 JP', siapkan: 'Peta sederhana sekitar sekolah, penggaris',
    inti: 'Penting atau tidaknya informasi ditentukan oleh tujuan.',
    alur: [['Pemantik', '10 menit', 'Minta satu siswa menjelaskan jalan ke rumahnya. Kelas mencatat hanya yang diperlukan.'], ['Saring', '20 menit', 'Alat bus dengan dua tujuan. Bandingkan jawabannya.'], ['LKPD 1.3', '50 menit', 'Tiga masalah dengan daftar informasi yang sama.'], ['Rute', '25 menit', 'Cari rute terpendek dan hitung selisihnya.'], ['Penutup', '15 menit', 'Terbitkan materi dan latihan pertemuan 3.']],
    miskonsepsi: [['Yang disisihkan itu salah.', 'Informasinya benar, hanya tidak dipakai kali ini.'], ['Makin banyak informasi makin baik.', 'Beri soal cerita dengan angka yang tidak terpakai.'], ['Jalan yang terlihat lurus pasti terdekat.', 'Jumlahkan angkanya, jangan mengira dari gambar.']],
    tanya: [['Apa hubungannya dengan komputer?', 'Program hanya menyimpan data yang diperlukan. Aplikasi absensi tidak menyimpan warna sepatu.'], ['Bagaimana kalau salah menyaring?', 'Jawabannya jadi keliru, dan kita ambil lagi informasinya.']],
    atas: 'Buat peta sekolah untuk dua tujuan: tamu dan petugas kebersihan.', bawah: 'Beri kartu informasi untuk dipindahkan ke kotak "dipakai" dan "disisihkan".'
  },
  {
    perangkat: 'Anchor 1.4, LKPD 1.4, 3 JP', siapkan: 'Kartu langkah, penggaris untuk diagram alir',
    inti: 'Algoritma yang baik bisa diikuti orang lain tanpa bertanya, termasuk di batas syaratnya.',
    alur: [['Pemantik', '15 menit', 'Bapak menjadi robot: siswa memberi perintah mengoles selai. Kerjakan persis seperti kata mereka.'], ['Konsep', '20 menit', 'Pseudocode dan diagram alir untuk syarat yang sama.'], ['Alat alur nilai', '10 menit', 'Coba 69, 70, dan 71.'], ['LKPD 1.4', '60 menit', 'Tulis pseudocode, lalu gambar diagram alirnya.'], ['Penutup', '15 menit', 'Tukar dengan teman untuk diuji. Terbitkan T2.']],
    miskonsepsi: [['≥ 70 berarti harus lebih dari 70.', 'Jalankan alatnya dengan nilai tepat 70.'], ['Belah ketupat boleh satu cabang.', 'Tanya: kalau syaratnya tidak terpenuhi, ke mana?'], ['Robot akan mengerti maksud kita.', 'Ulangi adegan selai.']],
    tanya: [['Batas di LKPD 75, di Astrolab 70. Yang benar?', 'Batasnya bisa diganti sesuai aturan. Cara kerjanya sama.'], ['Harus memakai huruf besar?', 'Supaya kata kunci mudah dilihat. Yang penting konsisten.']],
    atas: 'Tambahkan cabang ketiga: nilai ≥ 90 menulis "Sangat baik".', bawah: 'Susun kartu langkah yang diacak sebelum menulis sendiri.'
  },
  {
    perangkat: 'Anchor 1.5, 3 JP', siapkan: 'Kertas berpetak, pion atau penghapus sebagai Bot',
    inti: 'Keempat pilar dipakai berurutan, lalu hasilnya diuji dan dibetulkan.',
    alur: [['Pemantik', '10 menit', 'Bacakan masalah Box: empat ujian, sepuluh jam.'], ['Bobot', '20 menit', 'Siswa memberi bobot pada ujiannya sendiri dan membagi waktunya.'], ['Bot langkah', '25 menit', 'Kerjakan di Astrolab, lalu bandingkan banyak perintahnya.'], ['Proyek', '50 menit', 'Tiap kelompok menyelesaikan satu masalah sekolah dengan keempat pilar.'], ['Penutup', '15 menit', 'Terbitkan T3, lalu T4 untuk persiapan ulangan.']],
    miskonsepsi: [['Pilarnya selalu berurutan dan sekali jalan.', 'Boleh kembali ke pilar sebelumnya kalau ada yang kurang.'], ['Putar kanan berarti pindah ke petak kanan.', 'Siswa berdiri dan berputar di tempat.'], ['Kalau salah, hapus semuanya.', 'Cari langkah pertama yang salah.']],
    tanya: [['Bobotnya ditentukan siapa?', 'Oleh yang mengerjakan, asal alasannya jelas.'], ['Apakah selalu ada rute yang terbaik?', 'Bisa ada beberapa yang sama baiknya.']],
    atas: 'Cari rute Bot dengan 8 perintah, dan jelaskan mengapa tidak bisa kurang.', bawah: 'Peragakan perintahnya dengan pion di kertas berpetak lebih dulu.'
  }
];
export default { id: 'inf7-1', bekal, paket };
