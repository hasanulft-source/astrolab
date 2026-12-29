// IPA VIII, Bab 7: bekal mengajar tiap pertemuan dan paket tugas T1–T5. Hanya diunduh aplikasi guru.
// Paketnya dibuat dari berkas Excel di folder perangkat ajar dengan uji/buat-paket.py.
import paket from './ipa8-7.tugas.json';

const bekal = [
  {
    perangkat: 'LKPD 7.1, 3 JP', video: 'Episode 24, Box Menggali Kebun', siapkan: 'Botol bening 600 mL, tanah dari dua tempat, air, sedikit sabun cair, penggaris, sekop kecil',
    inti: 'Tanah berisi mineral, bahan organik, air, dan udara. Teksturnya ditentukan perbandingan pasir, debu, dan liat.',
    alur: [['Pemantik', '10 menit', 'Episode 24. Bandingkan warna tanah permukaan dan tanah galian.'], ['Komponen', '30 menit', 'Bagian A: komposisi dan lapisan.'], ['Uji botol', '35 menit', 'Bagian B. Kocok sekarang, baca besok. Pakai data cadangan untuk latihan hari ini.'], ['Hitung', '35 menit', 'Bagian B dan C.'], ['Penutup', '10 menit', 'Tebakan pasir dan liat.']],
    miskonsepsi: [['Tanah itu benda mati seluruhnya.', 'Satu sendok teh tanah subur bisa berisi jutaan sampai miliaran bakteri.'], ['Tanah dalam lebih subur karena lebih padat.', 'Bandingkan warna dan jumlah akar di lapisan A dan B.'], ['Persentase liat dihitung dari tinggi airnya.', 'Yang dijumlahkan hanya tebal endapan. Airnya tidak ikut.']],
    tanya: [['Kenapa pakai sabun?', 'Supaya butir liat tidak saling menempel, sehingga lapisannya terpisah lebih jelas.'], ['Lapisan liat kami tidak terlihat.', 'Liat bisa perlu lebih dari sehari. Airnya masih keruh berarti liatnya belum turun semua.'], ['Berapa lama tanah terbentuk?', 'Kira-kira ratusan tahun untuk 1 cm, tergantung batuan dan iklimnya.']],
    atas: 'Bandingkan hasil uji botol dengan segitiga tekstur, lalu tentukan nama tanahnya.', bawah: 'Pakai contoh yang tebal totalnya 10 cm, sehingga persennya langsung terbaca.'
  },
  {
    perangkat: 'LKPD 7.2, 2 JP', video: 'Episode 25, Box Banjir Kecil', siapkan: 'Gelas ukur atau botol berskala, tanah pasir, kebun, dan liat yang kering, gelas plastik berlubang, stopwatch HP',
    inti: 'Porositas menunjukkan banyaknya ruang, laju resapan menunjukkan cepatnya air lewat. Keduanya tidak selalu sejalan.',
    alur: [['Pemantik', '8 menit', 'Episode 25.'], ['Porositas', '25 menit', 'Bagian A.'], ['Resapan', '30 menit', 'Bagian B: catat tiap menit, lalu grafik.'], ['Penutup', '17 menit', 'Latihan bagian C, lalu terbitkan T1.']],
    miskonsepsi: [['Porositas besar berarti cepat meresap.', 'Lihat data liat: 100 mL tertampung, tetapi hanya 15 mL yang lewat dalam 5 menit.'], ['Pasir menyerap air ke dalam butirnya.', 'Airnya mengisi celah di antara butir. Butir pasirnya sendiri tidak menyerap.'], ['Laju resapan selalu tetap.', 'Lihat grafik pasir. Makin lama makin landai, karena airnya tinggal sedikit.']],
    tanya: [['Kenapa tanahnya harus kering?', 'Tanah basah sudah berisi air, jadi hasilnya terlalu kecil.'], ['Biopori itu apa?', 'Lubang tegak berisi sampah organik. Air masuk lewat lubangnya, dan cacing ikut menggemburkan.'], ['Kenapa sawah sengaja tidak meresap?', 'Lapisan bawahnya dipadatkan supaya air tetap menggenang untuk padi.']],
    atas: 'Rancang campuran pasir dan liat yang resapannya 10 mL/menit. Uji dan perbaiki.', bawah: 'Bedakan dengan dua pertanyaan: berapa banyak? berapa cepat?'
  },
  {
    perangkat: 'LKPD 7.3, 3 JP', video: 'Episode 26, Box Petani Cabai', siapkan: 'Kertas indikator pH universal, air suling, sendok, tali dan pasak untuk petak 50 cm × 50 cm, sekop kecil',
    inti: 'pH menentukan tanaman yang cocok. Populasi cacing diperkirakan dari petak contoh, lalu dikalikan luas lahan.',
    alur: [['Pemantik', '10 menit', 'Episode 26.'], ['pH', '35 menit', 'Bagian A: ukur tanah dari tiga tempat.'], ['Cacing', '45 menit', 'Bagian B di kebun sekolah. Kembalikan cacing dan tanahnya.'], ['Bandingkan', '30 menit', 'Bagian C: urutkan lahan dengan tiga data.']],
    miskonsepsi: [['pH besar berarti lebih asam.', 'Bandingkan dengan air jeruk yang pH-nya sekitar 2.'], ['Makin banyak kapur makin baik.', 'Kalau pH lewat 7,5, banyak tanaman kesulitan menyerap besi dan fosfor.'], ['Cacing memakan akar.', 'Cacing tanah memakan sisa tumbuhan yang membusuk.']],
    tanya: [['Boleh pakai air keran?', 'Lebih baik air suling, karena air keran punya pH sendiri.'], ['Kertas lakmus bisa memberi angka?', 'Tidak. Lakmus hanya menunjukkan asam atau basa. Angkanya dari indikator universal.'], ['Kenapa petaknya 0,25 m²?', 'Cukup kecil untuk dihitung, dan mudah dijadikan 1 m² dengan dikali 4.']],
    atas: 'Hitung berapa petak contoh yang diperlukan supaya rata-ratanya tidak banyak berubah lagi.', bawah: 'Ganti "dibagi 0,25" dengan "dikali 4" dulu, lalu tunjukkan bahwa hasilnya sama.'
  },
  {
    perangkat: 'LKPD 7.4, dikerjakan mandiri', video: 'Episode 27, Box Mengejar Setetes Air', siapkan: 'Tidak ada alat khusus. Siswa memerlukan video dan LKPD 7.4',
    inti: 'Air dan karbon terus berputar. Hutan memperbesar resapan dan mengambil CO₂.',
    alur: [['Di rumah', '20 menit', 'Episode 27, lalu bagian A.'], ['Di rumah', '25 menit', 'Bagian B: data curah hujan dan diagram batangnya.'], ['Di kelas', '10 menit', 'Bahas soal nomor 1 dan 3 pada pertemuan berikutnya. Terbitkan T2.']],
    miskonsepsi: [['Awan adalah uap air.', 'Uap air tidak terlihat. Awan terdiri atas titik air atau kristal es yang sangat kecil.'], ['Tumbuhan hanya menyerap CO₂.', 'Tumbuhan juga bernapas dan melepas CO₂. Pada siang hari yang diserap lebih banyak.'], ['Hujan di hutan lebih sedikit, jadi tidak banjir.', 'Hujannya bisa sama. Yang berbeda air yang mengalir di permukaan.']],
    tanya: [['Jumlah air di Bumi berubah?', 'Hampir tetap. Yang berubah tempat dan wujudnya.'], ['Kenapa fosil disebut simpanan karbon?', 'Berasal dari makhluk hidup jutaan tahun lalu, jadi karbonnya terkubur lama.'], ['Bagaimana menghitung rata-rata hujan harian?', 'Curah hujan sebulan dibagi banyak hari dalam bulan itu.']],
    atas: 'Cari data curah hujan Banda Aceh dari BMKG, lalu bandingkan bulan paling basah dan paling kering.', bawah: 'Mulai dari rata-rata tiga data yang jumlahnya mudah dibagi.'
  },
  {
    perangkat: 'LKPD 7.5, 3 JP', video: 'Episode 28, Box Menghitung Asap', siapkan: 'Kalkulator, catatan kegiatan siswa sehari sebelumnya, label daya pada alat listrik',
    inti: 'Jejak karbon adalah jumlah kegiatan dikali faktor emisi. Penyumbang terbesar dikurangi lebih dulu.',
    alur: [['Pemantik', '10 menit', 'Episode 28.'], ['Faktor emisi', '25 menit', 'Bagian A. Latih W, Wh, dan kWh.'], ['Jejakku', '45 menit', 'Bagian B: hitung sendiri, lalu bandingkan dengan tiga teman.'], ['Pohon', '30 menit', 'Bagian C.'], ['Penutup', '10 menit', 'Tiap siswa memilih satu kebiasaan untuk diubah.']],
    miskonsepsi: [['Listrik bersih karena tidak berasap di rumah.', 'Tanyakan bahan bakar pembangkitnya.'], ['Daya sama dengan energi.', 'Lampu 10 W semalaman bisa lebih boros daripada setrika 300 W yang sebentar.'], ['Menanam satu pohon menghapus jejak karbon kita.', 'Satu pohon hanya sekitar 20 kg setahun. Jejak harian 2 kg sudah 730 kg setahun.']],
    tanya: [['Angka faktor emisinya resmi?', 'Tidak. Angkanya dibulatkan untuk latihan. Nilai resminya berbeda menurut kendaraan dan pembangkit.'], ['Motor listrik nol emisi?', 'Tidak keluar asap di jalan, tetapi listriknya tetap punya jejak karbon.'], ['Kenapa sampah menghasilkan CO₂?', 'Sampah organik yang membusuk melepas CO₂ dan metana. Metana memerangkap panas lebih kuat.']],
    atas: 'Buat rencana menurunkan jejak karbon keluarga 25%, lengkap dengan hitungannya.', bawah: 'Kerjakan motor dan sampah dulu. Listrik menyusul, karena ada langkah kWh.'
  },
  {
    perangkat: 'LKPD 7.6, 2 JP', video: 'Episode 29, Box di Tempat Pembuangan Sampah', siapkan: 'Penggaris dan pensil warna untuk diagram batang, gambar simbol limbah B3',
    inti: 'Pencemar tanah berasal dari banyak kegiatan. Kelebihannya dihitung dibandingkan batas aman.',
    alur: [['Pemantik', '8 menit', 'Episode 29.'], ['Sumber dan dampak', '22 menit', 'Bagian A.'], ['Hitung dan gambar', '35 menit', 'Bagian B: persen, lalu diagram dengan garis batas aman.'], ['Penutup', '15 menit', 'Latihan bagian C.']],
    miskonsepsi: [['Kelebihan dibagi kadar yang diukur.', 'Pembandingnya batas aman. Pakai contoh harga yang naik.'], ['Tanah tercemar pasti berbau atau berwarna.', 'Logam berat tidak terlihat dan tidak berbau. Harus diuji di laboratorium.'], ['Plastik ramah lingkungan boleh dibuang di mana saja.', 'Banyak yang hanya terurai di tempat pengomposan industri yang panas.']],
    tanya: [['Batas aman 100 mg/kg itu aturan resmi?', 'Itu angka latihan. Batas resmi berbeda menurut negara dan pemakaian lahannya.'], ['mg/kg itu apa?', 'Banyaknya mg pencemar dalam 1 kg tanah. Sama dengan ppm.'], ['Baterai dibuang ke mana?', 'Kumpulkan di kotak khusus sekolah, lalu serahkan ke dinas lingkungan hidup atau bank sampah yang menerimanya.']],
    atas: 'Data titik A sampai E: ramalkan jarak yang aman, lalu jelaskan seberapa yakin ramalan itu.', bawah: 'Pakai batas aman 100 dulu, sehingga selisihnya langsung menjadi persen.'
  },
  {
    perangkat: 'LKPD 7.7, 3 JP', video: 'Episode 30, Box dan Bunga Matahari', siapkan: 'Pensil dua warna, penggaris, kertas berpetak',
    inti: 'Mikroorganisme menguraikan pencemar, tumbuhan menyerapnya. Hasilnya dinilai dari persen penurunan dan dibandingkan dengan kontrol.',
    alur: [['Pemantik', '10 menit', 'Episode 30.'], ['Konsep', '25 menit', 'Bagian A dan contohnya.'], ['Data', '50 menit', 'Bagian B: grafik tiga garis, lalu persen penurunan.'], ['Latihan', '25 menit', 'Bagian C.'], ['Penutup', '10 menit', 'Terbitkan T3.']],
    miskonsepsi: [['Logam diuraikan oleh tanaman.', 'Logam tidak bisa diuraikan, hanya berpindah ke tanaman.'], ['Petak tanpa tanaman tidak berguna.', 'Tanpa petak itu, penurunan karena hujan tidak bisa dibedakan.'], ['Penurunan 60% berarti sisanya 60%.', 'Sisanya 40%. Gambar batang sebelum dan sesudah.']],
    tanya: [['Kenapa akar wangi?', 'Akarnya dalam dan tahan di tanah yang buruk.'], ['Eceng gondok di sungai juga membersihkan?', 'Ia menyerap sebagian pencemar, tetapi kalau terlalu banyak menutup sungai dan mengurangi oksigen.'], ['Kenapa penurunannya makin lambat?', 'Makin sedikit pencemarnya, makin sedikit yang bisa diserap akar.']],
    atas: 'Buat ramalan bulan ke-6 untuk akar wangi dengan dua cara: penurunan tetap dan persentase tetap. Bandingkan.', bawah: 'Hitung selisihnya dulu untuk semua baris, baru dibagi kadar awal.'
  },
  {
    perangkat: 'LKPD 7.8, proyek mandiri', video: 'Episode 31, Box Menyelamatkan Bukit', siapkan: 'Timbangan, dua ember untuk memilah sampah, wadah kompos di rumah',
    inti: 'Tanah dijaga dengan memperlambat air, menutup permukaannya, dan mengembalikan bahan organik.',
    alur: [['Di rumah', '20 menit', 'Episode 31, lalu bagian A.'], ['Di rumah', '1 hari', 'Bagian B: timbang dan pilah sampah.'], ['Di kelas', '15 menit', 'Kumpulkan data kelas dan susun rencana kompos. Terbitkan T5, lalu T4 sebelum SAS.']],
    miskonsepsi: [['Kompos selalu berbau busuk.', 'Kompos yang cukup udara berbau seperti tanah hutan.'], ['Terasering menghentikan air.', 'Airnya tetap turun, hanya lebih pelan.'], ['Tanah yang hanyut cepat terbentuk lagi.', 'Untuk 1 cm saja perlu ratusan tahun.']],
    tanya: [['Berapa lama kompos jadi?', 'Biasanya 1 sampai 3 bulan, tergantung ukuran cacahan, kelembapan, dan seringnya dibalik.'], ['Sisa daging boleh?', 'Sebaiknya tidak. Baunya mengundang tikus dan lalat.'], ['Kenapa hasilnya hanya 40%?', 'Airnya menguap dan sebagian karbonnya lepas sebagai CO₂.']],
    atas: 'Buat anggaran massa: berapa kg sampah kantin yang bisa dikurangi tiap semester kalau semua organiknya dikomposkan?', bawah: 'Isi rencana dengan data cadangan dulu, baru ganti dengan data kelas.'
  }
];
export default { id: 'ipa8-7', bekal, paket };
