// IPA VII, Bab 7: bekal mengajar tiap pertemuan dan paket tugas T1–T4. Hanya diunduh aplikasi guru.
// Paketnya dibuat dari berkas Excel di folder perangkat ajar dengan uji/buat-paket.py.
import paket from './ipa7-7.tugas.json';

const bekal = [
  {
    perangkat: 'LKPD 7.1, 3 JP', video: 'Episode 20, Box Pesan Tiket ke Jupiter', siapkan: 'Kalkulator, bola voli dan kelereng untuk pembanding',
    inti: '1 SA kira-kira 150 juta km. Planet dalam kecil dan berbatu, planet luar sangat besar dan sebagian besar gas atau es.',
    alur: [['Pemantik', '10 menit', 'Episode 20. Tebak berapa tahun Box duduk di pesawat.'], ['Baca data', '25 menit', 'LKPD bagian A, urutkan planet menurut jarak dan menurut ukuran.'], ['Hitung', '50 menit', 'Bagian B: SA ke km, perbandingan diameter, lalu lama terbang ke Jupiter.'], ['Kelompokkan', '20 menit', 'Planet dalam dan luar dari datanya, bukan dari hafalan.'], ['Penutup', '15 menit', 'Tebakan Neptunus di lapangan sekolah.']],
    miskonsepsi: [['SA adalah satuan waktu.', 'Satuan astronomi mengukur jarak, seperti kilometer.'], ['Diameter 11 kali berarti isinya 11 kali.', 'Kubus bersisi 2 cm muat 8 kubus bersisi 1 cm. Isi bertambah pangkat tiga.'], ['Urutan ukuran sama dengan urutan jarak.', 'Mars lebih jauh dari Bumi tetapi lebih kecil.']],
    tanya: [['Kenapa Pluto tidak ada di tabel?', 'Sejak 2006 digolongkan planet kerdil karena berbagi orbit dengan banyak benda lain.'], ['Jarak planet ke Matahari selalu sama?', 'Berubah sedikit, karena orbitnya agak lonjong. Tabel memuat rata-ratanya.'], ['Kenapa Uranus dan Neptunus biru?', 'Metana di atmosfernya menyerap cahaya merah.']],
    atas: 'Hitung lama cahaya Matahari sampai ke tiap planet, dengan 8,3 menit untuk 1 SA.', bawah: 'Bulatkan dulu jaraknya: Mars 1,5 SA, Jupiter 5 SA, Neptunus 30 SA.'
  },
  {
    perangkat: 'LKPD 7.2, 2 JP', video: 'Episode 21, Box Berlari ke Neptunus', siapkan: 'Meteran, 9 bendera kertas, peluit',
    inti: 'Pada model berskala, planet dalam berdesakan dan planet luar berjauhan. Makin jauh planetnya, makin lama revolusinya, dan naiknya makin curam.',
    alur: [['Pemantik', '8 menit', 'Episode 21, lalu hitung jarak modelnya di kelas.'], ['Lapangan', '30 menit', 'LKPD bagian A. Pasang bendera sampai Saturnus, sisanya ditunjuk arahnya saja.'], ['Grafik', '25 menit', 'Bagian B, periode terhadap jarak.'], ['Penutup', '17 menit', 'Hitung umur di Jupiter. Terbitkan T1.']],
    miskonsepsi: [['Gambar di buku berskala.', 'Ingatkan saat Box berlari ke Neptunus.'], ['Jarak dua kali berarti periode dua kali.', 'Lihat Saturnus dan Uranus: 29,5 dan 84 tahun.'], ['Planet selalu berjajar lurus.', 'Tiap planet bergerak dengan kecepatannya sendiri, jarang segaris.']],
    tanya: [['Kenapa planet jauh lebih lambat?', 'Lintasannya lebih panjang dan tarikan Matahari di sana lebih lemah.'], ['Boleh sambung garis grafiknya lurus-lurus?', 'Lebih baik kurva halus, karena polanya melengkung.'], ['Hujan, bagaimana?', 'Pakai koridor dengan skala 1 SA = 1 m, atau kertas karton 1 SA = 2 cm.']],
    atas: 'Coba kuadratkan periode dan pangkat tigakan jarak. Apa yang kamu temukan? (Hukum III Kepler)', bawah: 'Kerjakan empat planet dalam dulu, lalu Jupiter.'
  },
  {
    perangkat: 'LKPD 7.3 atau versi Lab, 3 JP', video: 'Episode 22, Telepon dari London', siapkan: 'Bola atau globe, senter, stiker kecil, atau Lab Bumi',
    inti: 'Bumi berotasi ke timur, 15° setiap jam. Ke timur jamnya ditambah, ke barat dikurangi.',
    alur: [['Pemantik', '10 menit', 'Episode 22. Kenapa sepupu Box mengantuk?'], ['Peragaan', '30 menit', 'LKPD bagian A dengan senter, atau Lab Bumi.'], ['Hitung zona', '45 menit', 'Bagian B. Mulai dari WIB ke WITA dan WIT, baru London.'], ['Melewati tengah malam', '20 menit', 'Satu contoh bersama, harinya ikut ditulis.'], ['Penutup', '15 menit', 'Soal siaran langsung dari Jayapura.']],
    miskonsepsi: [['Matahari mengelilingi Bumi setiap hari.', 'Putar badan di tempat sambil melihat papan tulis. Papannya tampak bergerak, padahal kita yang berputar.'], ['Ke timur dikurangi.', 'Tanya siapa yang lebih dulu pagi. Yang lebih dulu, jamnya lebih besar.'], ['Kota yang zona waktunya sama melihat Matahari terbit bersamaan.', 'Bandingkan waktu subuh di Banda Aceh dan Surabaya.']],
    tanya: [['Kenapa London musim panas menjadi UTC+1?', 'Mereka memajukan jam satu jam pada musim panas supaya sorenya lebih terang.'], ['Kenapa Aceh dan Jawa zonanya sama?', 'Batas zona mengikuti wilayah, bukan tepat garis bujur, supaya pemerintahan dan perdagangan mudah.'], ['Bumi pernah berhenti berputar?', 'Tidak. Hanya melambat sangat sedikit, sekitar 2 milisekon per seratus tahun.']],
    atas: 'Cari waktu yang wajar untuk rapat daring antara Banda Aceh, Tokyo, dan London.', bawah: 'Gambar garis dengan WIB, WITA, WIT berjajar dari kiri ke kanan, lalu melompat satu kotak satu jam.'
  },
  {
    perangkat: 'LKPD 7.4 atau versi Lab, 2 JP', video: 'Episode 23, Box di Oslo', siapkan: 'Globe miring atau bola dengan lidi, senter, atau Lab Bumi',
    inti: 'Musim dan lama siang ditentukan sumbu Bumi yang miring 23,5°, bukan jarak ke Matahari.',
    alur: [['Pemantik', '8 menit', 'Episode 23. Apakah musim terjadi karena Bumi mendekat?'], ['Data', '25 menit', 'LKPD bagian A, selisih lama siang empat kota.'], ['Peragaan', '20 menit', 'Bawa globe miring mengelilingi senter. Arah miringnya jangan ikut berputar.'], ['Grafik', '17 menit', 'Lama siang terhadap lintang.'], ['Penutup', '10 menit', 'Tahun kabisat. Terbitkan T2.']],
    miskonsepsi: [['Musim panas karena Bumi dekat dengan Matahari.', 'Bumi paling dekat bulan Januari, saat Eropa bersalju.'], ['Sumbu Bumi berayun ke kiri dan ke kanan.', 'Arahnya tetap. Yang berubah posisi Bumi terhadap Matahari.'], ['Indonesia punya dua musim karena sumbu miring saja.', 'Kemarau dan hujan terutama mengikuti arah angin muson.']],
    tanya: [['Di kutub benar-benar enam bulan siang?', 'Di titik kutub, ya. Matahari tidak terbenam selama kira-kira enam bulan.'], ['Tahun 2100 kabisat?', 'Tidak. Tahun ratusan harus habis dibagi 400, karena setahun sedikit kurang dari 365,25 hari.'], ['Puasa di Oslo bagaimana?', 'Ada fatwa yang memberi pilihan mengikuti waktu kota terdekat atau Mekkah. Arahkan ke guru agama.']],
    atas: 'Perkirakan lama siang di lintang 45° LU dari grafikmu, lalu periksa di internet.', bawah: 'Bandingkan dua kota saja, Banda Aceh dan Oslo.'
  },
  {
    perangkat: 'LKPD 7.5 atau versi Lab, 3 JP', video: 'Episode 24, Box Menunggu Purnama', siapkan: 'Senter, bola besar dan kecil, atau Lab Bulan',
    inti: 'Fase karena sudut pandang kita, gerhana karena bayangan. Gerhana hanya terjadi kalau ketiganya segaris.',
    alur: [['Pemantik', '10 menit', 'Episode 24. Kenapa nelayan memperhatikan Bulan?'], ['Fase dan gerhana', '45 menit', 'LKPD bagian A. Kepala siswa sebagai Bumi, bola kecil sebagai Bulan.'], ['Siklus', '20 menit', 'Bagian B, tanggal purnama berikutnya.'], ['Pasang surut', '30 menit', 'Bagian C, grafik dan selisihnya.'], ['Penutup', '15 menit', 'Tebakan suhu Bumi 60 tahun terakhir.']],
    miskonsepsi: [['Sabit karena bayangan Bumi.', 'Pegang bola di samping kepala. Bayangan kepala tidak kena, tetapi bolanya tampak separuh terang.'], ['Gerhana seharusnya tiap bulan.', 'Tunjukkan dua gelang yang miring 5°.'], ['Pasang hanya karena angin.', 'Angin membuat ombak. Pasang teratur dua kali sehari karena Bulan.']],
    tanya: [['Aman melihat gerhana bulan?', 'Aman, seperti melihat Bulan biasa. Yang berbahaya menatap Matahari.'], ['Kenapa Bulan merah saat gerhana?', 'Sedikit cahaya merah dibelokkan atmosfer Bumi ke Bulan.'], ['Awal Ramadan juga dari Bulan?', 'Ya, dari hilal, sabit pertama sesudah bulan baru.']],
    atas: 'Pakai data pasang surut Banda Aceh hari ini untuk memilih jam memancing yang tepat.', bawah: 'Tempel delapan gambar fase secara melingkar, lalu siswa berjalan mengelilinginya.'
  },
  {
    perangkat: 'LKPD 7.6, 1 JP', video: 'Episode 25, Box Kepanasan di Rumah Kaca', siapkan: 'Tidak ada alat khusus',
    inti: 'Efek rumah kaca alami diperlukan, kelebihannya yang memanaskan Bumi. Mitigasi mengurangi penyebab, adaptasi menyesuaikan diri.',
    alur: [['Pemantik', '6 menit', 'Episode 25, cukup sampai penjelasan kaca.'], ['Baca dan tandai', '12 menit', 'LKPD bagian A, garis bawahi satu kalimat penting tiap kotak.'], ['Peta konsep', '12 menit', 'Bagian B dan C berpasangan.'], ['Penutup', '10 menit', 'Satu tindakan yang akan dilakukan minggu ini. Terbitkan T3 dan T4.']],
    miskonsepsi: [['Hari yang panas adalah bukti perubahan iklim.', 'Satu hari itu cuaca. Iklim dilihat dari puluhan tahun.'], ['Lubang ozon penyebab pemanasan global.', 'Dua masalah berbeda. Ozon menahan ultraviolet, gas rumah kaca menahan panas.'], ['Menanam bakau hanya adaptasi.', 'Bakau juga menyimpan karbon, jadi termasuk keduanya. Terima jawaban yang beralasan.']],
    tanya: [['Bumi pernah lebih panas dari sekarang?', 'Pernah, jutaan tahun lalu, tetapi perubahannya jauh lebih lambat.'], ['Bukannya letusan gunung juga menghasilkan CO₂?', 'Ya, tetapi kurang dari 1% dari yang dilepas manusia tiap tahun.'], ['Kenapa ada yang tidak percaya?', 'Bahas buktinya: catatan suhu, inti es, dan percobaan CO₂. Hampir semua ahli iklim sepakat.']],
    atas: 'Hitung CO₂ dari perjalanan ke sekolah selama sebulan, lalu usulkan satu cara menguranginya.', bawah: 'Pakai kartu gambar yang ditempel ke kolom penyebab, dampak, dan tindakan.'
  }
];
export default { id: 'ipa7-7', bekal, paket };
