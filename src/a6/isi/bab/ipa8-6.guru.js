// IPA VIII, Bab 6: bekal mengajar tiap pertemuan dan paket tugas T1–T4. Hanya diunduh aplikasi guru.
// Paketnya dibuat dari berkas Excel di folder perangkat ajar dengan uji/buat-paket.py.
import paket from './ipa8-6.tugas.json';

const bekal = [
  {
    perangkat: 'LKPD 6.1, 3 JP', video: 'Episode 16, Box Bikin Minuman', siapkan: 'Air gula, air garam, susu, santan encer, air + pasir, kopi bubuk, senter HP, kertas saring, gelas bening',
    inti: 'Campuran dibedakan dengan tiga uji: senter, didiamkan, dan disaring. Kadar membandingkan zat terlarut dengan massa larutan.',
    alur: [['Pemantik', '10 menit', 'Episode 16, lalu matikan lampu kelas dan nyalakan senter.'], ['Uji', '45 menit', 'Bagian A. Selama menunggu 10 menit, kelompok menyaring.'], ['Hitung', '40 menit', 'Bagian B. Tekankan massa larutan, bukan massa air.'], ['Penutup', '25 menit', 'Kelompokkan delapan bahan bersama-sama.']],
    miskonsepsi: [['Susu itu larutan karena tampak merata.', 'Sorot dengan senter. Berkasnya terlihat jelas.'], ['Garam dapur termasuk campuran karena dari laut.', 'NaCl yang murni adalah senyawa, jadi zat tunggal. Yang campuran air lautnya.'], ['Kadar = zat terlarut / pelarut.', 'Pakai contoh siswa berkacamata: pembaginya seluruh kelas.']],
    tanya: [['Darah termasuk apa?', 'Suspensi, karena sel darahnya bisa mengendap. Plasmanya sendiri koloid.'], ['Udara larutan juga?', 'Ya, larutan gas. Kalau ada debu atau kabut, menjadi koloid.'], ['Kenapa langit biru?', 'Molekul udara menghamburkan cahaya biru lebih kuat. Ini hamburan Rayleigh, mirip tetapi tidak sama dengan efek Tyndall.']],
    atas: 'Rancang cara mengurutkan lima larutan gula dari yang paling encer tanpa mencicipi.', bawah: 'Isi tabel uji dulu dengan ya atau tidak. Nama jenisnya menyusul.'
  },
  {
    perangkat: 'LKPD 6.2, 2 JP', video: 'Episode 17, Box Si Penggemar Gula', siapkan: 'Gelas, air 50 mL, garam, gula pasir, sendok teh, timbangan kalau ada, pensil dua warna',
    inti: 'Pada suhu tertentu ada batas massa zat yang bisa larut dalam 100 g air. Suhu mengubah batas itu, mengaduk tidak.',
    alur: [['Pemantik', '8 menit', 'Episode 17.'], ['Ukur', '25 menit', 'Bagian A: tambah satu sendok, aduk, ulangi.'], ['Grafik', '27 menit', 'Bagian B: dua zat dalam satu kotak.'], ['Penutup', '20 menit', 'Latihan bagian C.']],
    miskonsepsi: [['Mengaduk menaikkan kelarutan.', 'Aduk larutan yang sudah jenuh selama satu menit. Endapannya tetap ada.'], ['Larutan jenuh berarti gelasnya penuh.', 'Jenuh tentang zat yang larut, bukan volume airnya.'], ['Semua zat jauh lebih mudah larut di air panas.', 'Lihat garis NaCl. Hampir mendatar.']],
    tanya: [['Hasil kami hanya 15 g garam, salah?', 'Tidak. Sendok tidak sama penuh dan garam butuh waktu untuk larut. Yang penting polanya.'], ['Larutan lewat jenuh contohnya apa?', 'Madu. Kalau lama disimpan, gulanya bisa mengkristal.'], ['Kenapa ikan butuh air sejuk?', 'Oksigen lebih sulit larut di air hangat.']],
    atas: 'Dari grafik, perkirakan kelarutan KNO₃ pada 50 °C, lalu jelaskan kenapa jawabannya hanya perkiraan.', bawah: 'Pakai air 100 g terus. Soal 50 g dan 250 g menyusul setelah lancar.'
  },
  {
    perangkat: 'LKPD 6.3, 3 JP', video: 'Episode 18, Box Petani Garam', siapkan: 'Pasir 20 g, air garam 100 mL, kertas saring atau kain, corong, gelas, timbangan',
    inti: 'Filtrasi memisahkan menurut ukuran butir. Evaporasi mengambil zat terlarut dengan menguapkan pelarutnya.',
    alur: [['Pemantik', '10 menit', 'Episode 18. Apa yang lolos, apa yang tertahan?'], ['Filtrasi', '40 menit', 'Bagian A. Pasir dijemur, ditimbang pada akhir jam. Bisa juga di Lab Pemisahan dengan LKPD 6.3 versi Lab.'], ['Evaporasi', '40 menit', 'Bagian B: tabel dan grafik garam terhadap air laut.'], ['Latihan', '30 menit', 'Bagian C, lalu terbitkan T1.']],
    miskonsepsi: [['Garam bisa disaring dari air laut.', 'Cicipi filtrat air garam (pakai bahan dapur dan gelas bersih). Masih asin.'], ['Efisiensi boleh lebih dari 100%.', 'Kalau lebih, pasirnya belum kering. Yang ikut tertimbang adalah air.'], ['Garam ikut menguap bersama air.', 'Lihat bekas air laut yang mengering di kulit atau di batu.']],
    tanya: [['Kenapa garam tambak kadang kotor?', 'Lumpur dan garam lain ikut tertinggal. Karena itu dimurnikan lagi di pabrik.'], ['Kadar 3,5% itu di semua laut?', 'Rata-rata. Di dekat muara sungai lebih kecil, di Laut Merah lebih besar.'], ['Kenapa garam baru muncul di akhir?', 'Selama airnya masih banyak, garamnya masih larut. Kristal muncul setelah larutannya jenuh.']],
    atas: 'Hitung luas tambak yang diperlukan untuk 1 ton garam kalau tinggi airnya 5 cm.', bawah: 'Mulai dari 1.000 kg air laut = 35 kg garam, lalu kalikan.'
  },
  {
    perangkat: 'LKPD 6.4, 2 JP', video: 'Episode 19, Box Menanam Kristal', siapkan: 'Gula pasir, air panas 100 mL, gelas bersih, benang, pemberat kecil, kertas penutup',
    inti: 'Larutan jenuh yang didinginkan mengeluarkan kelebihan zatnya sebagai kristal. Massanya sama dengan selisih kelarutan.',
    alur: [['Pemantik', '8 menit', 'Episode 19.'], ['Proyek', '27 menit', 'Bagian A. Air panas dituang guru.'], ['Hitung', '30 menit', 'Bagian B: selisih kelarutan, lalu air yang bukan 100 g.'], ['Bandingkan', '15 menit', 'Bagian C.']],
    miskonsepsi: [['Kristalisasi sama dengan evaporasi.', 'Tanya: di akhir, airnya masih ada atau habis?'], ['Kristalnya muncul karena gula bertambah.', 'Gulanya tetap. Yang turun batas larutnya.'], ['Kristal KNO₃ = kelarutan pada suhu akhir.', 'Itu yang masih larut. Kristalnya selisihnya.']],
    tanya: [['Kristal kami tidak tumbuh, kenapa?', 'Biasanya larutannya belum jenuh saat panas, atau gelasnya sering digoyang.'], ['Kenapa kristal yang tumbuh lambat lebih besar?', 'Partikelnya punya waktu untuk menempel di kristal yang sudah ada, tidak membentuk kristal baru.'], ['Kristal KNO₃ boleh dicoba?', 'Tidak di kelas. KNO₃ hanya dipakai sebagai data hitungan. Praktiknya memakai gula.']],
    atas: 'Bandingkan persen zat yang kembali sebagai kristal untuk KNO₃ dan NaCl dari 80 °C ke 20 °C.', bawah: 'Beri dua kotak: "larut saat panas" dan "masih larut saat dingin". Kristalnya selisih kedua kotak.'
  },
  {
    perangkat: 'LKPD 6.5, 3 JP', video: 'Episode 20, Box di Penyulingan Nilam', siapkan: 'Tidak ada pembakaran di kelas. Tutup panci bening dan air panas untuk memperagakan pengembunan',
    inti: 'Destilasi memanfaatkan beda titik didih, dan hasilnya adalah uap yang didinginkan. Sublimasi mengubah padat langsung menjadi gas.',
    alur: [['Pemantik', '10 menit', 'Episode 20. Peragakan titik air di balik tutup panci.'], ['Prinsip', '30 menit', 'Bagian A: urutkan titik didih. Penyulingannya di Lab Pemisahan dengan LKPD 6.5 versi Lab.'], ['Grafik dan hitung', '50 menit', 'Bagian B: baca bagian yang mendatar, lalu efisiensi.'], ['Sublimasi', '30 menit', 'Bagian C.']],
    miskonsepsi: [['Suhu tertahan karena pemanasnya mati.', 'Panasnya tetap masuk, tetapi dipakai untuk mendidih.'], ['Zat yang titik didihnya tinggi keluar dulu.', 'Tanya: bensin atau air, mana yang lebih cepat hilang kalau tumpah?'], ['Kamper mencair dulu baru menguap.', 'Lihat kamper di lemari. Mengecil tanpa ada bekas basah.']],
    tanya: [['Minyak nilam titik didihnya jauh di atas 100 °C. Kenapa ikut keluar dengan uap air?', 'Uap air membawa minyaknya pada suhu di bawah 100 °C. Namanya destilasi uap. Sesudah dingin, minyak dan air terpisah karena tidak bercampur.'], ['Etanol dari penyulingan bisa 100%?', 'Tidak. Paling tinggi sekitar 96%, karena pada kadar itu etanol dan air mendidih bersama.'], ['Soal tuak untuk apa?', 'Hanya contoh hitungan. Tekankan bahwa minuman keras dilarang dan berbahaya.']],
    atas: 'Gambar grafik suhu untuk campuran tiga zat: aseton, etanol, dan air. Ada berapa bagian yang mendatar?', bawah: 'Urutkan kartu titik didih dulu. Yang kecil keluar lebih dulu.'
  },
  {
    perangkat: 'LKPD 6.6, 2 JP', video: 'Episode 21, Box Detektif Tinta', siapkan: 'Kertas saring 3 cm × 12 cm, tiga spidol hitam berbeda merek, gelas, air atau alkohol 70%, pensil, penggaris',
    inti: 'Zat warna naik dengan kecepatan berbeda bersama pelarut. Rf adalah hasil bagi jarak noda dengan jarak pelarut.',
    alur: [['Pemantik', '8 menit', 'Episode 21.'], ['Percobaan', '32 menit', 'Bagian A. Spidol yang tidak permanen memakai air, yang permanen memakai alkohol.'], ['Kasus', '25 menit', 'Bagian B: hitung Rf dan cari spidolnya.'], ['Penutup', '15 menit', 'Diskusi pewarna di jajanan.']],
    miskonsepsi: [['Air mengubah tinta hitam menjadi warna lain.', 'Warnanya sudah ada sejak awal. Campur cat biru, merah, dan kuning, hasilnya gelap.'], ['Jarak noda yang sama berarti zatnya sama.', 'Pelarutnya mungkin naik berbeda. Hitung Rf-nya.'], ['Rf bersatuan cm.', 'cm dibagi cm, satuannya hilang.']],
    tanya: [['Spidol kami tidak terurai.', 'Mungkin spidol permanen, jadi perlu alkohol. Bisa juga tintanya memang hanya satu zat warna.'], ['Noda diukur dari mana?', 'Dari garis awal ke tengah noda.'], ['Alkohol 70% aman di kelas?', 'Aman kalau jauh dari api dan jendela dibuka. Tutup botolnya lagi setelah dituang.']],
    atas: 'Uji zat warna daun: gerus daun bayam dengan sedikit alkohol, lalu lakukan kromatografi.', bawah: 'Ukur jarak pelarut lebih dulu dan tulis besar. Angka itu selalu menjadi pembagi.'
  },
  {
    perangkat: 'LKPD 6.7, 3 JP', video: 'Episode 22, Box di Laboratorium Klinik', siapkan: 'Gelas bening, air, minyak goreng, pewarna makanan, magnet, pasir, garam, serbuk besi atau paku kecil',
    inti: 'Metode dipilih dari sifat yang berbeda. Corong pisah dan sentrifugasi sama-sama memakai beda massa jenis.',
    alur: [['Pemantik', '10 menit', 'Episode 22.'], ['Lapisan', '30 menit', 'Bagian A. Teteskan pewarna, perhatikan ke mana ia larut.'], ['Hitung', '25 menit', 'Bagian B.'], ['Pohon keputusan', '40 menit', 'Bagian C, lalu peragakan pasir, garam, dan besi.'], ['Penutup', '15 menit', 'Terbitkan T2 dan T3.']],
    miskonsepsi: [['Semua cairan bisa dipisahkan dengan corong pisah.', 'Campur air dan sirup. Ada lapisannya?'], ['Sentrifus memisahkan karena warnanya berbeda.', 'Yang turun yang lebih rapat. Warna hanya membantu kita melihatnya.'], ['Satu campuran hanya punya satu metode.', 'Air berpasir bisa disaring, diendapkan, atau disentrifugasi. Pilih yang paling mudah.']],
    tanya: [['Mesin cuci termasuk sentrifugasi?', 'Pengeringnya, ya. Airnya terlempar keluar lewat lubang.'], ['Kenapa santan perlu dipanaskan untuk diambil minyaknya?', 'Panas merusak lapisan protein di sekitar butir minyak, sehingga butirnya bergabung dan naik.'], ['Madu dan air kenapa akhirnya bercampur?', 'Madu larut di air. Lapisannya hanya sementara.']],
    atas: 'Campuran pasir, garam, kamper, dan serbuk besi. Tulis dua urutan yang sama-sama berhasil.', bawah: 'Beri kartu berisi satu sifat dan satu metode, lalu pasangkan sebelum mengerjakan soal cerita.'
  },
  {
    perangkat: 'LKPD 6.8, 2 JP', video: 'Episode 23, Box Ikut Kunjungan PDAM', siapkan: 'Botol bekas, kapas, arang, pasir halus, pasir kasar, kerikil, air keruh, tawas kalau ada',
    inti: 'Pengolahan air memakai beberapa metode berurutan. Kilang memisahkan minyak bumi dengan destilasi bertingkat.',
    alur: [['Pemantik', '8 menit', 'Episode 23.'], ['Saringan', '27 menit', 'Bagian A. Bandingkan air sebelum dan sesudah.'], ['Industri', '20 menit', 'Bagian B: menara minyak bumi.'], ['Rangkum', '25 menit', 'Bagian C, lalu terbitkan T4 sebelum ulangan.']],
    miskonsepsi: [['Air jernih dari saringan botol bisa diminum.', 'Kuman tidak terlihat. Airnya hanya untuk percobaan, jangan diminum.'], ['Air sungai yang diperlukan = air bersih × efisiensi.', 'Tanya: harus lebih banyak atau lebih sedikit daripada air bersihnya?'], ['Bagian atas menara paling panas karena uap naik.', 'Pemanasnya di bawah. Uap mendingin selama naik.']],
    tanya: [['Klorin di air keran berbahaya?', 'Kadarnya sangat kecil dan diatur. Baunya hilang kalau air didiamkan atau direbus.'], ['Tawas itu apa?', 'Garam aluminium. Ia membuat butir lumpur yang saling menolak jadi menempel.'], ['Residu minyak bumi untuk apa?', 'Antara lain aspal jalan.']],
    atas: 'Rancang percobaan untuk mencari takaran tawas yang paling pas bagi 1 L air keruh.', bawah: 'Hafalkan urutannya dengan kata kerja: gumpalkan, endapkan, saring, bunuh.'
  }
];
export default { id: 'ipa8-6', bekal, paket };
