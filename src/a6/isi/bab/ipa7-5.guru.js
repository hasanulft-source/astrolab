// IPA VII, Bab 5: bekal mengajar tiap pertemuan dan paket tugas T1–T4. Hanya diunduh aplikasi guru.
// Paketnya dibuat dari berkas Excel di folder perangkat ajar dengan uji/buat-paket.py.
import paket from './ipa7-5.tugas.json';

const bekal = [
  {
    perangkat: 'LKPD 5.1, 3 JP', video: 'Episode 6, Robot Penyedot Debu', siapkan: 'Stopwatch HP, ruang untuk melompat, 5 butir kacang hijau tiap kelompok',
    inti: 'Makhluk hidup punya kedelapan ciri sekaligus. Yang paling menentukan: tersusun atas sel, berkembang biak, dan tumbuh dari dalam.',
    alur: [['Pemantik', '10 menit', 'Putar Episode 6 sampai Box bilang robotnya hidup. Siswa mengisi dugaan H atau B di LKPD bagian A.'], ['Periksa ciri', '30 menit', 'LKPD bagian B, satu objek satu kelompok. Minta alasan tiap tanda centang.'], ['Ukur napas', '35 menit', 'Bagian C. Satu menit duduk, lompat 30 s, ukur lagi. Siswa yang sakit atau asma menjadi pencatat.'], ['Hitung', '30 menit', 'Kenaikan, persentase, lalu rata-rata kelompok.'], ['Penutup', '15 menit', 'Kasus batas di bagian D, lalu tebakan kecambah terang dan gelap.']],
    miskonsepsi: [['Yang bergerak pasti hidup, yang diam pasti mati.', 'Tanya tentang kipas angin dan biji kacang. Kipas bergerak tetapi tidak punya sel. Biji diam tetapi berkecambah kalau diberi air.'], ['Tumbuhan tidak bernapas, hanya berfotosintesis.', 'Tumbuhan bernapas siang dan malam. Fotosintesis hanya saat ada cahaya.'], ['Persen kenaikan dibagi nilai akhir.', 'Tanya: naik dari mana? Angka awal itulah pembaginya.']],
    tanya: [['Api bernapas, kan? Butuh oksigen.', 'Api memakai oksigen untuk pembakaran. Bernapas terjadi di dalam sel, dan api tidak punya sel.'], ['Virus termasuk yang mana?', 'Di perbatasan. Virus tidak punya sel dan hanya bisa memperbanyak diri di dalam sel makhluk lain.'], ['Kenapa napas saya malah turun sesudah melompat?', 'Biasanya karena telat mulai menghitung atau napasnya ditahan. Ukur ulang, langsung begitu berhenti melompat.']],
    atas: 'Rancang percobaan untuk membuktikan bahwa kecambah bernapas, misalnya dengan air kapur di botol tertutup.', bawah: 'Pakai angka awal 10 atau 20 kali/menit dulu, supaya persennya mudah dibayangkan.'
  },
  {
    perangkat: 'LKPD 5.2, 2 JP', video: 'Episode 7, Kecambah Box dan Kecambah Bot', siapkan: 'Kecambah tiap kelompok, penggaris, pensil dua warna',
    inti: 'Rata-rata pertumbuhan memakai selang hari, bukan banyaknya hari. Lebih tinggi tidak sama dengan lebih sehat.',
    alur: [['Pemantik', '8 menit', 'Episode 7. Tanya siapa yang menang, simpan jawabannya.'], ['Ukur', '12 menit', 'Ukur kecambah sendiri dan bandingkan dengan data video.'], ['Gambar', '25 menit', 'Dua garis di satu kotak, beda warna, sumbu diberi nama dan satuan.'], ['Hitung', '25 menit', 'Selang hari dulu, baru rata-ratanya, lalu selisih keduanya.'], ['Penutup', '10 menit', 'Simpulkan mana yang lebih sehat dengan dua bukti. Terbitkan T1.']],
    miskonsepsi: [['Dari hari 1 ke hari 6 ada 6 hari.', 'Suruh siswa mengangkat enam jari dan menghitung selanya.'], ['Kecambah gelap lebih sehat karena lebih tinggi.', 'Tekan pelan batangnya. Yang gelap mudah rebah.'], ['Tumbuhan perlu cahaya untuk berkecambah.', 'Buktinya di lemari tetap berkecambah. Cahaya perlu untuk menghijau dan membuat makanan.']],
    tanya: [['Dari mana makanannya kalau gelap?', 'Dari cadangan di keping biji. Kalau habis sebelum mendapat cahaya, kecambahnya mati.'], ['Kenapa kecambah di jendela membengkok?', 'Sisi yang gelap memanjang lebih cepat, jadi batangnya condong ke cahaya.'], ['Kecambah kami mati, bagaimana?', 'Catat apa adanya. Bahas kemungkinan penyebabnya: terlalu basah, kering, atau busuk. Hitungannya memakai data video.']],
    atas: 'Perkirakan tinggi kecambah pada hari ke-10 dari grafiknya, lalu jelaskan mengapa perkiraan itu bisa meleset.', bawah: 'Tulis pertambahan tiap hari di bawah tabel dulu, lalu dijumlahkan dan dibagi.'
  },
  {
    perangkat: 'LKPD 5.3, 3 JP', video: 'Episode 8, Box Membereskan Gudang', siapkan: 'Delapan benda dari tas tiap kelompok',
    inti: 'Klasifikasi itu bertingkat. Makin ke bawah anggotanya makin sedikit dan makin mirip. Kekerabatan dihitung dari banyaknya takson yang sama.',
    alur: [['Pemantik', '10 menit', 'Episode 8. Mengapa Bot tidak menemukan gelas ukurnya?'], ['Kelompokkan', '25 menit', 'Isi tas dikelompokkan dua tingkat. Kelompok lain menebak kriterianya.'], ['Takson', '40 menit', 'LKPD bagian B. Hitung takson yang sama antara kucing dan tiga hewan lain.'], ['Nama ilmiah', '30 menit', 'Bagian C, betulkan empat penulisan. Minta siswa menggarisbawahi terpisah tiap kata.'], ['Penutup', '15 menit', 'Tebak kerabat padi dari nama ilmiahnya.']],
    miskonsepsi: [['Kingdom paling bawah karena disebut pertama.', 'Gambar corong: lebar di atas, sempit di bawah. Kingdom di bagian yang lebar.'], ['Hewan yang mirip pasti berkerabat dekat.', 'Lumba-lumba mirip hiu, padahal lebih dekat dengan kucing.'], ['Nama ilmiah digarisbawahi menyambung.', 'Tunjukkan dua garis yang terpisah di bawah genus dan spesies.']],
    tanya: [['Siapa yang memberi nama ilmiah?', 'Penemunya, mengikuti aturan yang disepakati para ilmuwan. Cara dua kata ini dipopulerkan Carolus Linnaeus.'], ['Kenapa ada nama yang disingkat, misalnya P. tigris?', 'Genusnya sudah disebut lengkap sebelumnya, jadi berikutnya boleh disingkat.'], ['Manusia nama ilmiahnya apa?', 'Homo sapiens. Genus Homo, kelas Mammalia, ordo Primata.']],
    atas: 'Cari takson lengkap satu tumbuhan di sekitar rumah, lalu bandingkan dengan milik teman.', bawah: 'Pakai kartu tujuh takson yang diurutkan bersama di meja sebelum mengisi tabel.'
  },
  {
    perangkat: 'LKPD 5.4, 2 JP', video: 'Episode 9, Box Tersesat di Kebun', siapkan: 'Enam daun berbeda tiap kelompok',
    inti: 'Kunci dikotomi selalu bercabang dua dengan ciri yang berlawanan. Lima kingdom dibedakan dari sel, membran inti, dan cara mendapat makanan.',
    alur: [['Pemantik', '8 menit', 'Episode 9, lalu satu contoh jalur dikerjakan bersama.'], ['Pakai', '15 menit', 'LKPD bagian A, empat hewan dan banyak langkahnya.'], ['Susun', '30 menit', 'Bagian B, kunci untuk enam daun. Tukar dengan kelompok lain dan catat perbaikannya.'], ['Kingdom', '17 menit', 'Bagian C, tiga pertanyaan untuk tiap makhluk hidup.'], ['Penutup', '10 menit', 'Terbitkan T2 dan simpan tebakan sensus.']],
    miskonsepsi: [['Pasangan ciri cukup dua yang berbeda.', 'Uji dengan satu contoh yang cocok dengan keduanya, misalnya ular hijau untuk "bersisik" dan "hijau".'], ['Jamur termasuk tumbuhan.', 'Tanya warna hijaunya di mana. Tanpa klorofil, jamur tidak bisa membuat makanan sendiri.'], ['Semua yang bersel satu itu bakteri.', 'Amuba dan paramesium bersel satu tetapi punya membran inti, jadi Protista.']],
    tanya: [['Apakah kunci dikotomi harus persis sama?', 'Tidak. Urutan cirinya boleh berbeda, asal semua makhluk hidup sampai ke namanya.'], ['Kenapa sekarang ada yang menyebut enam atau tujuh kingdom?', 'Ilmuwan memecah Monera dan menata ulang sesudah bisa membandingkan gen. Di kelas VII kita memakai lima.'], ['Ragi itu makhluk hidup?', 'Ya. Ragi termasuk jamur bersel satu. Yang di kemasan sedang dorman.']],
    atas: 'Susun kunci dikotomi untuk delapan teman sekelas dengan ciri yang bisa diamati dan tidak menyinggung.', bawah: 'Beri kunci setengah jadi: nomor 1 sampai 3 sudah terisi, siswa melengkapi sisanya.'
  },
  {
    perangkat: 'LKPD 5.5, 3 JP', video: 'Episode 10, Sensus Ala Box', siapkan: 'Papan jalan, halaman sekolah, kantong untuk contoh daun yang gugur',
    inti: 'Yang menentukan kelompok adalah ciri tubuh, bukan tempat hidup atau cara bergerak. Hasil sensus dibaca lewat persen dan perbandingan.',
    alur: [['Pemantik', '10 menit', 'Episode 10, lalu ingatkan lagi tebakan minggu lalu.'], ['Sensus', '40 menit', 'Bagian B di halaman, 10 tumbuhan, 20 menit di luar. Amati tanpa mencabut.'], ['Hitung', '20 menit', 'Persentase dan perbandingan paling sederhana.'], ['Hewan', '35 menit', 'Bagian C, 12 hewan ke lima kelas.'], ['Penutup', '15 menit', 'Buktikan kelelawar mamalia dengan dua ciri.']],
    miskonsepsi: [['Yang bisa terbang pasti burung, yang di laut pasti ikan.', 'Bandingkan kelelawar, penguin, dan lumba-lumba dari penutup tubuh dan cara bernapasnya.'], ['Daun kelapa menyirip, jadi dikotil.', 'Yang dilihat tulang daun di tiap helai kecilnya. Tulangnya sejajar.'], ['Berdarah dingin artinya darahnya dingin.', 'Suhunya mengikuti lingkungan. Cicak di tempat panas suhu tubuhnya juga tinggi.']],
    tanya: [['Pepaya monokotil atau dikotil?', 'Dikotil. Tulang daunnya menjari dan bagian bunganya kelipatan lima.'], ['Buaya jantungnya berapa ruang?', 'Empat. Buaya pengecualian di antara reptil.'], ['Pisang itu pohon?', 'Pisang termasuk monokotil dan batang yang kita lihat adalah pelepah daun yang bertumpuk.']],
    atas: 'Bandingkan hasil sensus dua lokasi yang cahayanya berbeda, lalu jelaskan perbedaannya.', bawah: 'Bekali tiap kelompok dengan dua contoh daun, satu sejajar dan satu menyirip, untuk pembanding.'
  },
  {
    perangkat: 'LKPD 5.6, 2 JP', video: 'Episode 11, Box dan Gajah Sumatra', siapkan: 'Kalkulator boleh dipakai untuk memeriksa',
    inti: 'Dua populasi dibandingkan dari persen perubahannya, bukan dari jumlah yang hilang. Upaya pelestarian harus menjawab penyebabnya.',
    alur: [['Pemantik', '8 menit', 'Episode 11. Ingatkan bahwa angka di papan adalah data contoh.'], ['Tingkat keanekaragaman', '12 menit', 'Bagian A dengan contoh dari Aceh.'], ['Hitung dan gambar', '35 menit', 'Bagian B: perubahan, persen, peringkat, lalu grafik tiga garis.'], ['Usul', '15 menit', 'Bagian C: dua upaya, alasannya, dan siapa yang bisa melakukannya.'], ['Penutup', '10 menit', 'Terbitkan T3, lalu T4 sebagai persiapan UTS.']],
    miskonsepsi: [['Yang jumlah hilangnya paling banyak pasti paling terancam.', 'Kehilangan 5 dari 10 dibandingkan 5 dari 100.'], ['Kalau turun 20% lalu naik 20%, jumlahnya kembali seperti semula.', 'Hitung dari 100 ekor: menjadi 80 ekor, lalu 96 ekor.'], ['Semua kebun binatang itu buruk, atau semuanya sudah cukup.', 'Ex situ menolong saat jumlahnya kritis, tetapi hewannya tetap perlu hutan untuk kembali.']],
    tanya: [['Berapa jumlah gajah sumatra yang sebenarnya?', 'Sulit dihitung pasti dan angkanya berubah. Cari data terbaru dari Kementerian Kehutanan atau IUCN bersama siswa.'], ['Kenapa ada orang memasang jerat?', 'Ada yang menyasar babi hutan untuk melindungi kebun, dan ada yang sengaja memburu satwa. Upayanya jadi berbeda.'], ['Apa yang bisa dilakukan anak SMP?', 'Tidak membeli satwa liar atau bagian tubuhnya, melapor kalau melihat perdagangannya, dan menyebarkan informasi yang benar.']],
    atas: 'Perkirakan tahun berapa populasi contoh itu habis kalau penurunannya tetap, lalu sebutkan kelemahan perkiraan itu.', bawah: 'Sediakan tabel dengan kolom selisih yang sudah terisi, siswa tinggal membagi dengan nilai awalnya.'
  }
];
export default { id: 'ipa7-5', bekal, paket };
