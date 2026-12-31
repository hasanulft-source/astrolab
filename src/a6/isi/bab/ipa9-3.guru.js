// IPA IX, Bab 3: bekal mengajar tiap pertemuan dan paket tugas T1–T2. Hanya diunduh aplikasi guru.
// Paketnya ditulis di uji/tulis-paket9.py. LKPD-nya ada di folder 06 IPA IX/BAB 03 milik guru.
import paket from './ipa9-3.tugas.json';

const LKPD = ['P1 - LKPD 3.1 Pubertas dan Organ Reproduksi Laki-laki', 'P2 - LKPD 3.2 Organ Reproduksi Perempuan dan Sel Kelamin', 'P3 - LKPD 3.3 Siklus Menstruasi', 'P4 - LKPD 3.4 Kehamilan dan Pertumbuhan Janin', 'P5 - LKPD 3.5 Kesehatan Reproduksi dan Batas Tubuh'];
const L = n => LKPD[n - 1];
const bekal = [
  {
    perangkat: L(1), video: '', siapkan: 'Kesepakatan kelas di karton, kotak pertanyaan tanpa nama, grafik laju tinggi',
    inti: 'Pubertas wajar, waktunya berbeda, dan tidak untuk dijadikan bahan ejekan.',
    alur: [['Kesepakatan', '15 menit', 'Memakai nama organ yang benar, tidak menunjuk teman, boleh tidak menjawab.'], ['Grafik', '30 menit', 'Baca laju tinggi laki-laki dan perempuan.'], ['Perubahan', '25 menit', 'Kelompokkan: laki-laki, perempuan, keduanya.'], ['Organ', '25 menit', 'Ikuti jalurnya di Astrolab, lengkapi bagan.'], ['Penutup', '15 menit', 'Jawab pertanyaan dari kotak.']],
    miskonsepsi: [['Mimpi basah itu penyakit.', 'Tanda pubertas yang wajar.'], ['Yang pendek saat SMP akan selalu pendek.', 'Puncak tumbuhnya bisa datang belakangan.'], ['Urine dan semen bisa keluar bersamaan.', 'Ada otot yang menutup jalur urine.']],
    tanya: [['Siswa tertawa terus, bagaimana?', 'Wajar di awal. Beri waktu sebentar, lalu ingatkan kesepakatannya.'], ['Perlu memisahkan laki-laki dan perempuan?', 'Tidak harus. Sediakan waktu bertanya terpisah kalau siswanya lebih nyaman.'], ['Orang tua keberatan?', 'Tunjukkan materinya lebih awal. Isinya tentang fungsi tubuh dan perlindungan diri.']],
    atas: 'Hitung laju tinggi dari data mentah, lalu gambar grafiknya sendiri.', bawah: 'Pakai kartu nama organ dan tugasnya untuk dipasangkan.'
  },
  {
    perangkat: L(2), video: '', siapkan: 'Bagan organ yang masih kosong, penggaris, kartu perbandingan sel',
    inti: 'Tiap organ punya tugas, dan sel kelamin membawa setengah kromosom.',
    alur: [['Pembuka', '10 menit', 'Ingatkan kesepakatan kelas.'], ['Bagan', '30 menit', 'Lengkapi nama dan tugas lima organ.'], ['Skala', '25 menit', 'Gambar sel telur dan sel sperma dengan skala 1.000 kali.'], ['Kebersihan', '25 menit', 'Susun daftar kebiasaan untuk laki-laki dan perempuan.'], ['Penutup', '15 menit', 'Kotak pertanyaan.']],
    miskonsepsi: [['Pembuahan terjadi di rahim.', 'Di tuba falopi. Rahim tempat menempelnya.'], ['Sel telur dibuat tiap bulan.', 'Sudah ada sejak lahir, tiap bulan satu yang matang.'], ['Keputihan selalu penyakit.', 'Yang bening dan tidak berbau umumnya wajar.']],
    tanya: [['Boleh memakai sabun khusus kewanitaan?', 'Air bersih sudah cukup. Sabun wangi bisa mengganggu kuman baik.'], ['Kenapa sel sperma harus jutaan?', 'Sebagian besar tidak sampai ke sel telur.'], ['Sunat manfaatnya apa?', 'Lebih mudah menjaga kebersihan dan mengurangi risiko beberapa infeksi.']],
    atas: 'Jelaskan akibat gangguan pada satu organ terhadap organ lainnya.', bawah: 'Beri bagan yang hurufnya sudah terisi sebagian.'
  },
  {
    perangkat: L(3), video: '', siapkan: 'Kalender kosong, data siklus rekaan, contoh pembalut, tablet tambah darah untuk ditunjukkan',
    inti: 'Siklus adalah pola yang bisa dihitung, dan menstruasi adalah hal yang sehat.',
    alur: [['Pembuka', '10 menit', 'Laki-laki juga belajar, supaya bisa menghargai dan membantu.'], ['Kalender', '35 menit', 'Tandai tiga siklus rekaan, cari hari ovulasinya.'], ['Rata-rata', '25 menit', 'Hitung dan bandingkan keteraturannya.'], ['Anemia', '20 menit', 'Susun menu kaya zat besi yang murah.'], ['Penutup', '15 menit', 'Terbitkan T1.']],
    miskonsepsi: [['Ovulasi selalu hari ke-14.', 'Kira-kira 14 hari sebelum menstruasi berikutnya.'], ['Tidak boleh keramas atau berolahraga.', 'Boleh.'], ['Darah menstruasi itu darah kotor.', 'Itu darah biasa dan lapisan dinding rahim.']],
    tanya: [['Boleh memakai data siklus siswa?', 'Jangan. Pakai data rekaan.'], ['Nyeri sekali, wajar?', 'Nyeri ringan wajar. Kalau sampai tidak bisa sekolah, sarankan periksa.'], ['Tablet tambah darah membuat mual?', 'Bisa. Minum sesudah makan, jangan bersama teh atau kopi.']],
    atas: 'Bandingkan dua data siklus dengan rata-rata yang sama tetapi sebaran yang berbeda.', bawah: 'Beri kalender yang sudah ditandai hari pertamanya.'
  },
  {
    perangkat: L(4), video: '', siapkan: 'Tabel pertumbuhan janin, kertas grafik, benda dengan massa 1 g, 100 g, dan 1 kg',
    inti: 'Satu sel tumbuh menjadi bayi dalam 40 minggu, dijaga plasenta.',
    alur: [['Fenomena', '10 menit', 'Bandingkan benda 1 g dengan 3,4 kg.'], ['Grafik', '35 menit', 'Gambar massa janin terhadap umur kehamilan.'], ['Laju', '25 menit', 'Hitung pertambahan tiap minggu pada tiga selang.'], ['Penjaga janin', '20 menit', 'Plasenta, tali pusar, air ketuban.'], ['Penutup', '15 menit', 'Risiko kehamilan pada umur remaja.']],
    miskonsepsi: [['Janin bernapas dengan paru-paru.', 'O₂ datang lewat plasenta.'], ['Darah ibu mengalir ke janin.', 'Hanya zatnya yang bertukar.'], ['Umur kehamilan dihitung dari pembuahan.', 'Dari hari pertama menstruasi terakhir.']],
    tanya: [['Bayi keluar dari mana?', 'Jawab langsung: lewat vagina, atau lewat operasi di perut ibu.'], ['Siswa bertanya tentang hubungan seksual?', 'Jawab singkat sesuai materi: sel sperma masuk ke tubuh perempuan lewat hubungan suami istri. Lalu kembali ke pembuahan.'], ['Ada siswa yang keluarganya kehilangan bayi?', 'Hindari contoh keguguran tanpa persiapan. Beri pilihan untuk keluar sebentar.']],
    atas: 'Bandingkan laju pertambahan panjang dan massa, lalu jelaskan kenapa puncaknya berbeda.', bawah: 'Beri sumbu grafik yang sudah jadi dan tiga titik pertama.'
  },
  {
    perangkat: L(5), video: '', siapkan: 'Nomor layanan di papan, kartu situasi, daftar orang dewasa yang bisa dihubungi di sekolah',
    inti: 'Tahu cara melindungi diri dan ke mana meminta tolong.',
    alur: [['Pembuka', '10 menit', 'Beri tahu dulu bahwa topiknya bisa terasa berat, dan siapa yang bisa ditemui.'], ['Batas tubuh', '25 menit', 'Latih kalimat menolak dengan suara jelas.'], ['Mitos HIV', '25 menit', 'Benar atau salah, disertai alasannya.'], ['Dunia maya', '25 menit', 'Bahas kartu situasi.'], ['Penutup', '15 menit', 'Tiap siswa menulis satu nama orang dewasa yang dipercaya. Terbitkan T2 dan cek akhir bab.']],
    miskonsepsi: [['HIV menular lewat nyamuk atau alat makan.', 'Tidak.'], ['Pelaku selalu orang asing.', 'Sering kali orang yang dikenal.'], ['Anak laki-laki tidak mungkin menjadi korban.', 'Bisa. Semua anak berhak ditolong.']],
    tanya: [['Siswa bercerita bahwa ia korban. Apa yang dilakukan?', 'Dengarkan, percaya, jangan berjanji merahasiakan dari pihak yang menolong. Laporkan ke tim perlindungan di sekolah dan SAPA 129.'], ['Boleh menanyakan rinciannya?', 'Cukup yang diperlukan untuk keselamatannya. Rinciannya ditanyakan petugas yang terlatih.'], ['Vaksin HPV untuk siapa?', 'Program nasional diberikan kepada siswi SD. Jadwal terbarunya tanyakan ke puskesmas.']],
    atas: 'Buat bahan kampanye anti ejekan terhadap orang dengan HIV, dengan data yang jelas sumbernya.', bawah: 'Pakai kartu situasi bergambar dengan tiga pilihan tindakan.'
  }
];

export default { id: 'ipa9-3', bekal, paket };
