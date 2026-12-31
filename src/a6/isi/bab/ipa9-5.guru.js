// IPA IX, Bab 5: bekal mengajar tiap pertemuan dan paket tugas T1–T4. Hanya diunduh aplikasi guru.
// Paketnya ditulis di uji/tulis-paket9.py. LKPD-nya ada di folder 06 IPA IX/BAB 05 milik guru.
import paket from './ipa9-5.tugas.json';

const bekal = [
  {
    perangkat: 'P1 - LKPD 5.1 Listrik Statis', video: '', siapkan: 'Balon, kain wol, penggaris plastik, potongan kertas kecil, benang, dinding yang kering',
    inti: 'Elektron berpindah saat dua benda digosok. Sejenis menolak, berbeda jenis menarik.',
    alur: [['Fenomena', '10 menit', 'Balon digosok ke rambut lalu ditempel ke dinding.'], ['Percobaan', '35 menit', 'Hitung potongan kertas yang terangkat setelah 5, 10, dan 20 gosokan.'], ['Dua balon', '20 menit', 'Gantung berdekatan, lalu jelaskan arah geraknya.'], ['Jarak', '30 menit', 'Pakai alat dua muatan, isi tabel jarak dan gaya.'], ['Penutup', '15 menit', 'Hitung jarak petir dan sepakati aturan aman saat badai.']],
    miskonsepsi: [['Menggosok menciptakan muatan baru.', 'Muatan hanya berpindah. Jumlahnya tetap.'], ['Proton ikut pindah.', 'Proton terikat di inti atom.'], ['Petir selalu menyambar benda tertinggi.', 'Lebih sering, tetapi tidak selalu. Tanah lapang tetap berbahaya.']],
    tanya: [['Kenapa percobaannya gagal hari ini?', 'Udara lembap membuat muatan cepat hilang. Keringkan balon dan rambutnya, atau pakai penggaris dan wol.'], ['Kenapa tersengat saat menyentuh pintu mobil?', 'Tubuh bermuatan karena bergesekan dengan kursi, lalu muatannya melompat ke logam.'], ['Mobil aman karena bannya karet?', 'Bukan. Badan logamnya menyalurkan muatan lewat luar.']],
    atas: 'Turunkan sendiri hubungan gaya dengan jarak dari tabel, lalu tebak gaya pada jarak 5 kali.', bawah: 'Pakai kartu + dan − yang bisa dipindah dari gambar rambut ke gambar balon.'
  },
  {
    perangkat: 'P2 - LKPD 5.2 Arus dan Tegangan', video: '', siapkan: 'Baterai AA, dudukan baterai, lampu kecil 2,5 V, kabel jepit, sakelar, amperemeter, voltmeter. Atau Lab Rangkaian Listrik dengan LKPD 5.2 versi Lab',
    inti: 'Arus adalah banyak muatan tiap sekon. Tegangan adalah pendorongnya.',
    alur: [['Fenomena', '10 menit', 'Senter yang mati padahal baterainya baru.'], ['Rangkai', '30 menit', 'Nyalakan satu lampu dengan paling sedikit alat.'], ['Alat ukur', '35 menit', 'Pasang amperemeter seri dan voltmeter paralel, baca skalanya.'], ['Hitung', '25 menit', 'I = Q / t, dengan waktu diubah ke sekon.'], ['Penutup', '15 menit', 'Gambar rangkaiannya dengan simbol.']],
    miskonsepsi: [['Arus dan tegangan sama saja.', 'Tegangan mendorong, arus yang mengalir.'], ['Arus habis di lampu.', 'Ukur sebelum dan sesudah lampu. Hasilnya sama.'], ['Elektron bergerak secepat cahaya.', 'Elektronnya pelan, kira-kira milimeter tiap sekon. Yang cepat dorongannya.']],
    tanya: [['Kenapa amperemeter tidak boleh dipasang paralel?', 'Hambatannya sangat kecil, jadi arusnya besar sekali dan alatnya rusak.'], ['mAh di power bank itu apa?', 'Banyak muatan. 1.000 mAh sama dengan arus 1 A selama 1 jam.'], ['Boleh mencoba dengan stopkontak?', 'Tidak. Semua percobaan memakai baterai.']],
    atas: 'Hitung lama pemakaian power bank 10.000 mAh dengan arus 2 A.', bawah: 'Sediakan rangkaian yang sudah jadi. Siswa tinggal menempelkan alat ukurnya.'
  },
  {
    perangkat: 'P3 - LKPD 5.3 Hukum Ohm', video: '', siapkan: 'Resistor 10 Ω, 20 Ω, 47 Ω, baterai 1 sampai 4 buah, amperemeter, voltmeter, kertas grafik. Atau Lab Rangkaian Listrik dengan LKPD 5.3 versi Lab',
    inti: 'Pada hambatan yang tetap, arus sebanding dengan tegangan.',
    alur: [['Fenomena', '10 menit', 'Dua lampu bentuknya sama, terangnya beda.'], ['Ambil data', '40 menit', 'Ukur arus untuk 1, 2, 3, dan 4 baterai.'], ['Grafik', '30 menit', 'Gambar titiknya, tarik garis, lalu bagi V dengan I di tiap titik.'], ['Rumus', '20 menit', 'Susun V = I × R dari datanya.'], ['Penutup', '15 menit', 'Kenapa tangan basah berbahaya?']],
    miskonsepsi: [['Hambatan berubah kalau tegangannya diubah.', 'Pada resistor tetap. Yang berubah arusnya.'], ['Kawat tebal hambatannya besar.', 'Justru lebih kecil, jalannya lebih lebar.'], ['Hambatan selalu merugikan.', 'Pemanas dan setrika memakai hambatan.']],
    tanya: [['Kenapa data kami tidak pas satu garis?', 'Hambatan kabel dan ketelitian alat ikut berpengaruh. Tarik garis yang paling dekat dengan semua titik.'], ['Lampu pijar mengikuti hukum Ohm?', 'Tidak persis. Hambatannya naik saat panas.'], ['Kenapa kabel tembaga, bukan perak?', 'Perak sedikit lebih baik, tetapi jauh lebih mahal.']],
    atas: 'Ukur lampu kecil pada beberapa tegangan, lalu jelaskan kenapa grafiknya melengkung.', bawah: 'Pakai tabel yang kolom V / I-nya sudah ada, dan kalkulator.'
  },
  {
    perangkat: 'P4 - LKPD 5.4 Rangkaian Seri', video: '', siapkan: 'Tiga lampu kecil yang sama, dudukan, baterai, kabel jepit, voltmeter, amperemeter. Atau Lab Rangkaian Listrik dengan LKPD 5.4 versi Lab',
    inti: 'Satu jalur: arus sama, tegangan terbagi, hambatan dijumlahkan.',
    alur: [['Fenomena', '10 menit', 'Lampu hias yang mati semua.'], ['Rangkai', '35 menit', 'Satu, dua, lalu tiga lampu seri. Catat terang dan tegangannya.'], ['Lepas satu', '10 menit', 'Ramalkan dulu, baru dicoba.'], ['Hitung', '40 menit', 'R pengganti, arus, lalu tegangan tiap lampu.'], ['Penutup', '15 menit', 'Terbitkan T1.']],
    miskonsepsi: [['Lampu pertama lebih terang karena dapat arus duluan.', 'Arusnya sama, jadi terangnya sama.'], ['Tiap lampu mendapat tegangan penuh.', 'Tegangannya terbagi.'], ['Baterai selalu memberi arus yang sama.', 'Arusnya bergantung pada hambatan rangkaian.']],
    tanya: [['Kenapa lampu kami terangnya beda padahal sejenis?', 'Hambatan tiap lampu tidak persis sama. Yang hambatannya lebih besar mendapat tegangan lebih besar.'], ['Lampu hias zaman sekarang kok tidak mati semua?', 'Rangkaiannya digabung antara seri dan paralel.'], ['Sakelar harus di sisi positif?', 'Di rangkaian baterai boleh di mana saja.']],
    atas: 'Cari hambatan tambahan supaya LED 3 V aman dipasang di 9 V.', bawah: 'Kerjakan rangkaian dua hambatan dulu, dengan urutan R, I, lalu V.'
  },
  {
    perangkat: 'P5 - LKPD 5.5 Rangkaian Paralel', video: '', siapkan: 'Alat yang sama dengan P4, contoh terminal listrik dengan tulisan batas arusnya. Atau Lab Rangkaian Listrik dengan LKPD 5.5 versi Lab',
    inti: 'Tiap cabang tersambung langsung ke sumber, jadi tegangannya sama.',
    alur: [['Fenomena', '10 menit', 'Lampu dapur putus, kulkas tetap jalan.'], ['Rangkai', '30 menit', 'Tambah cabang satu per satu, ukur arus dari baterai.'], ['Arus cabang', '25 menit', 'Hitung tiap cabang, lalu jumlahkan.'], ['Hambatan pengganti', '30 menit', 'Hubungkan dengan jalur tambahan.'], ['Penutup', '15 menit', 'Hitung arus terminal di rumah.']],
    miskonsepsi: [['Menambah lampu selalu membuat redup.', 'Pada paralel terangnya tetap.'], ['Hambatan pengganti paralel dijumlahkan.', 'Yang dijumlahkan kebalikannya, 1 / R.'], ['Arus di semua cabang sama.', 'Bergantung hambatannya.']],
    tanya: [['Kenapa lampu sedikit redup waktu pompa menyala?', 'Arus pompa besar saat mulai, jadi sebagian tegangan hilang di kabel.'], ['Rumus singkatnya bisa untuk tiga hambatan?', 'Tidak langsung. Kerjakan dua dulu, hasilnya digabung dengan yang ketiga.'], ['Baterai paralel jadi berapa volt?', 'Tetap 1,5 V, tetapi tahan lebih lama.']],
    atas: 'Hitung arus tiap hambatan pada rangkaian campuran.', bawah: 'Pakai hambatan yang sama besar dulu, jadi penggantinya setengah atau sepertiga.'
  },
  {
    perangkat: 'P6 - LKPD 5.6 Daya dan Energi Listrik', video: '', siapkan: 'Foto label daya alat rumah, struk token listrik, kalkulator, tabel pemakaian seminggu',
    inti: 'Yang dibayar adalah energi: daya dikali lama pemakaian.',
    alur: [['Fenomena', '10 menit', 'Lampu 10 jam atau setrika 1 jam, mana yang boros?'], ['Daya', '20 menit', 'Baca label alat dan hitung arusnya.'], ['Energi', '30 menit', 'Ubah ke kW, lalu kalikan dengan jam.'], ['Audit rumah', '35 menit', 'Hitung energi lima alat di rumah masing-masing.'], ['Penutup', '15 menit', 'Tulis satu rencana hemat dan hitung rupiahnya. Terbitkan T2.']],
    miskonsepsi: [['kWh sama dengan kW.', 'kW itu daya, kWh itu energi.'], ['Alat yang mati tidak memakai listrik sama sekali.', 'TV yang siaga tetap memakai beberapa watt.'], ['900 VA berarti boleh memakai 900 kWh.', '900 VA adalah batas daya sekaligus, bukan jatah energi.']],
    tanya: [['Tarif listrik sekarang berapa?', 'Berbeda menurut golongan dan bisa berubah. Lihat struk atau situs PLN, jangan pakai angka di soal.'], ['Token Rp50.000 kok tidak jadi 33 kWh?', 'Ada pajak penerangan jalan dan biaya lain, dan tarif golongannya berbeda.'], ['VA dan W sama?', 'Hampir sama untuk lampu dan pemanas. Untuk motor sedikit berbeda.']],
    atas: 'Hitung waktu balik modal mengganti semua lampu di sekolah dengan LED.', bawah: 'Beri tabel dengan kolom W, kW, jam, dan kWh. Isi berurutan dari kiri.'
  },
  {
    perangkat: 'P7 - LKPD 5.7 Magnet dan Medan Magnet', video: '', siapkan: 'Magnet batang, serbuk besi dalam wadah tertutup, kompas kecil, benda logam campuran, klip. Atau Lab Magnet dan Induksi dengan LKPD 5.7 versi Lab',
    inti: 'Magnet selalu punya dua kutub, dan Bumi juga magnet.',
    alur: [['Fenomena', '10 menit', 'Kompas selalu kembali ke arah yang sama.'], ['Garis medan', '35 menit', 'Taburkan serbuk besi di atas kertas, gambar polanya.'], ['Kekuatan', '30 menit', 'Hitung klip yang tertarik pada jarak 1 sampai 4 cm, buat grafiknya.'], ['Bumi', '20 menit', 'Tentukan arah utara sekolah dengan kompas.'], ['Penutup', '15 menit', 'Pilah benda logam.']],
    miskonsepsi: [['Semua logam ditarik magnet.', 'Hanya besi, nikel, kobalt, dan campurannya yang terasa kuat.'], ['Magnet besar pasti lebih kuat.', 'Bahannya lebih menentukan.'], ['Kutub utara magnet Bumi ada di utara.', 'Yang ada di dekat utara adalah kutub selatan magnetnya.']],
    tanya: [['Kompas menunjuk utara yang persis?', 'Melenceng sedikit. Di Aceh penyimpangannya kecil.'], ['Magnet merusak HP?', 'Magnet kecil biasanya hanya mengganggu kompasnya.'], ['Kenapa magnet kulkas menempel di pintu tetapi tidak di panci?', 'Sebagian panci dari aluminium atau baja tahan karat yang tidak feromagnetik.']],
    atas: 'Rancang cara mengukur kekuatan magnet yang hasilnya berupa angka dan bisa diulang.', bawah: 'Beri gambar magnet dengan panah yang belum lengkap.'
  },
  {
    perangkat: 'P8 - LKPD 5.8 Elektromagnet dan Trafo', video: '', siapkan: 'Paku besi, kawat email 2 m, baterai, klip, magnet, kumparan dan LED kalau ada, charger bekas untuk dibaca labelnya. Atau Lab Magnet dan Induksi dengan LKPD 5.8 versi Lab',
    inti: 'Listrik bisa membuat magnet, dan magnet yang bergerak bisa membuat listrik.',
    alur: [['Fenomena', '10 menit', 'Derek magnet di tempat besi tua.'], ['Elektromagnet', '40 menit', 'Uji 10, 20, 30 lilitan. Hitung klipnya, buat grafik.'], ['Induksi', '20 menit', 'Pakai alat di Astrolab atau dinamo sepeda.'], ['Trafo', '30 menit', 'Baca label charger, hitung perbandingan lilitannya.'], ['Penutup', '15 menit', 'Terbitkan T3.']],
    miskonsepsi: [['Trafo menciptakan energi.', 'Tegangan naik, arusnya turun. Dayanya paling banyak sama.'], ['Magnet diam di kumparan menghasilkan listrik.', 'Harus ada perubahan medan.'], ['Trafo bekerja dengan baterai.', 'Perlu arus bolak-balik.']],
    tanya: [['Kenapa charger terasa hangat?', 'Tidak semua energinya sampai ke HP. Sebagian menjadi panas.'], ['Kenapa kawatnya dilapisi email?', 'Supaya arus mengikuti lilitan, tidak memotong jalan.'], ['Pengisi daya nirkabel pakai apa?', 'Induksi juga. Dua kumparan tanpa inti yang menyambung.']],
    atas: 'Bandingkan energi yang terbuang di kabel pada 220 V dan 22.000 V.', bawah: 'Pakai trafo dengan perbandingan sederhana, misalnya 10 : 1.'
  },
  {
    perangkat: 'P9 - LKPD 5.9 Energi Alternatif', video: '', siapkan: 'Panel surya kecil kalau ada, peta potensi energi daerah, kartu untung dan rugi',
    inti: 'Pilih sumber energi dengan data: kebutuhan, potensi daerah, biaya, dan dampaknya.',
    alur: [['Fenomena', '10 menit', 'Atap sekolah yang panas dan kosong.'], ['Hitung', '35 menit', 'Berapa panel untuk satu kelas?'], ['Debat data', '35 menit', 'Tiap kelompok membela satu sumber untuk satu kabupaten.'], ['Aman listrik', '15 menit', 'Latihan urutan menolong korban tersetrum.'], ['Penutup', '15 menit', 'Terbitkan T4 dan cek akhir bab.']],
    miskonsepsi: [['Energi terbarukan tidak punya dampak.', 'Bendungan mengubah sungai, panel menghasilkan limbah.'], ['Panel perlu udara panas.', 'Yang diperlukan cahaya. Panel yang terlalu panas hasilnya malah turun.'], ['Kabel jatuh yang tidak berpercik aman.', 'Bisa masih bertegangan.']],
    tanya: [['Aceh punya potensi apa?', 'Panas bumi di Seulawah, air di sungai-sungai pegunungan, dan cahaya Matahari hampir di semua tempat.'], ['Nuklir termasuk terbarukan?', 'Umumnya tidak, karena uraniumnya terbatas. Emisi CO₂-nya rendah.'], ['Berapa lama panel bertahan?', 'Umumnya sekitar 25 tahun, dengan hasil yang turun perlahan.']],
    atas: 'Susun usulan satu halaman untuk kepala sekolah: jumlah panel, energi sebulan, dan penghematannya.', bawah: 'Beri lembar hitung yang tinggal diisi daya panel dan jam cahayanya.'
  }
];

export default { id: 'ipa9-5', bekal, paket };
