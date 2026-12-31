// IPA IX, Bab 4: bekal mengajar tiap pertemuan dan paket tugas T1–T3. Hanya diunduh aplikasi guru.
// Paketnya ditulis di uji/tulis-paket9.py. LKPD-nya ada di folder 06 IPA IX/BAB 04 milik guru.
import paket from './ipa9-4.tugas.json';

const bekal = [
  {
    perangkat: 'P1 - LKPD 4.1 DNA dan Kromosom', video: '', siapkan: 'Permen lunak empat warna, tusuk gigi, tali atau kawat untuk model DNA. Untuk isolasi DNA: pisang, sabun cuci piring, garam, alkohol dingin, saringan',
    inti: 'Gen adalah bagian DNA, DNA tersimpan di kromosom, dan sel kelamin membawa setengahnya.',
    alur: [['Fenomena', '10 menit', 'Siapa yang bisa menggulung lidah? Hitung persennya di kelas.'], ['Model DNA', '35 menit', 'Pasangkan empat warna permen dengan aturan A–T dan G–C.'], ['Hitung basa', '25 menit', 'Tukar model antarkelompok, temukan jumlah basa yang hilang.'], ['Kromosom', '30 menit', 'Dari 46 ke 23, lalu kembali ke 46.'], ['Penutup', '20 menit', 'Pertanyaan bagal dari latihan nomor terakhir.']],
    miskonsepsi: [['Gen hanya ada di darah.', 'Ada di hampir semua sel yang berinti. Sel darah merah dewasa justru tidak punya inti.'], ['Anak perempuan hanya menerima gen ibu.', 'Setengahnya selalu dari ayah.'], ['Makin banyak kromosom makin pintar.', 'Anjing punya 78, manusia 46.']],
    tanya: [['Bisa tidak menggulung lidah itu karena gen?', 'Gen ikut berpengaruh, tetapi tidak sesederhana satu gen dominan. Pakai sebagai data kelas saja.'], ['Kembar identik DNA-nya sama persis?', 'Hampir sama. Ada perubahan kecil yang muncul selama hidup.'], ['Kenapa DNA pisang bisa terlihat?', 'Yang tampak gumpalan jutaan DNA. Satu untai terlalu tipis untuk dilihat.']],
    atas: 'Kalau 22% basa adalah G, hitung persen ketiga basa lainnya.', bawah: 'Pakai kartu A, T, G, C berbentuk potongan gambar, jadi hanya pasangan yang benar yang bisa menyatu.'
  },
  {
    perangkat: 'P2 - LKPD 4.2 Persilangan Satu Sifat', video: '', siapkan: 'Kancing dua warna (100 kuning, 100 hijau), dua kantong kain untuk tiap kelompok, tabel data. Atau Lab Kebun Ercis dengan LKPD 4.2 versi Lab',
    inti: 'Yang heterozigot tampak dominan, tetapi masih menyimpan sifat resesif.',
    alur: [['Fenomena', '8 menit', 'Anak semuanya kuning. Ke mana hijaunya?'], ['Istilah', '20 menit', 'Genotipe, fenotipe, homozigot, heterozigot, dengan contoh ercis.'], ['Papan persilangan', '25 menit', 'Kerjakan lima persilangan.'], ['Kancing', '40 menit', 'Ambil satu dari tiap kantong 40 kali, catat, hitung persen, lalu gabungkan data sekelas.'], ['Penutup', '15 menit', 'Bandingkan data kelompok dengan data kelas.']],
    miskonsepsi: [['Sifat resesif hilang.', 'Muncul lagi di generasi berikutnya.'], ['3 : 1 berarti tiap 4 anak pasti 3 dan 1.', 'Itu peluang. Perlu data banyak supaya mendekati.'], ['Huruf besar artinya gennya lebih besar.', 'Hanya cara menulis.']],
    tanya: [['Mendel menghitung berapa ercis?', 'Untuk warna biji lebih dari 8.000 biji. Hasilnya sangat dekat dengan 3 : 1.'], ['Kenapa ercis?', 'Cepat tumbuh, sifatnya jelas, dan bisa menyerbuk sendiri.'], ['Bagaimana tahu KK atau Kk?', 'Silangkan dengan kk. Kalau ada yang hijau, ia Kk.']],
    atas: 'Rancang persilangan untuk memastikan genotipe tanaman ungu, dan tentukan paling sedikit berapa keturunan yang diperlukan supaya cukup yakin.', bawah: 'Beri papan yang sudah berisi huruf induknya. Siswa tinggal mengisi kotak.'
  },
  {
    perangkat: 'P3 - LKPD 4.3 Persilangan Dua Sifat', video: '', siapkan: 'Papan 4 × 4 di kertas A3, kartu biji empat jenis, dua dadu. Atau Lab Kebun Ercis dengan LKPD 4.3 versi Lab',
    inti: 'Tiap gamet membawa satu huruf dari tiap sifat, dan dua sifat diwariskan sendiri-sendiri.',
    alur: [['Pemanasan', '10 menit', 'Tulis gamet dari BBKk dan Bbkk.'], ['Gamet', '25 menit', 'Latihan g = 2ⁿ.'], ['Papan 16', '40 menit', 'Isi papan A3 bersama kelompok, warnai menurut fenotipe.'], ['Jalan pintas', '25 menit', 'Bandingkan dengan perkalian peluang.'], ['Penutup', '20 menit', 'Terbitkan T1.']],
    miskonsepsi: [['Gametnya Bb dan Kk.', 'Itu dua huruf dari sifat yang sama.'], ['Selalu 9 : 3 : 3 : 1.', 'Hanya kalau kedua induknya heterozigot untuk dua sifat.'], ['Peluangnya dijumlahkan.', 'Untuk "dan", dikalikan.']],
    tanya: [['Kalau tiga sifat?', 'Ada 8 macam gamet dan 64 kotak. Lebih cepat dengan perkalian peluang.'], ['Semua sifat bebas?', 'Tidak. Gen yang letaknya berdekatan di satu kromosom cenderung ikut bersama.'], ['Dipakai untuk apa?', 'Membuat bibit padi yang tahan hama sekaligus enak.']],
    atas: 'Hitung peluang bulat hijau dari BbKk × Bbkk tanpa membuat papan.', bawah: 'Kerjakan dua papan kecil 2 × 2 dulu, satu untuk bentuk dan satu untuk warna.'
  },
  {
    perangkat: 'P4 - LKPD 4.4 Sifat Intermediet dan Golongan Darah', video: '', siapkan: 'Bunga pukul empat atau gambar tiga warnanya, koin untuk X dan Y',
    inti: 'Tidak semua sifat punya pemenang. Ada yang bercampur tampilannya, ada yang tampak dua-duanya.',
    alur: [['Fenomena', '10 menit', 'Merah dan putih menghasilkan merah muda.'], ['Papan bunga', '25 menit', 'Mm × Mm dan artinya 1 : 2 : 1.'], ['Golongan darah', '35 menit', 'Pakai keluarga rekaan, bukan data keluarga siswa.'], ['Koin X dan Y', '25 menit', 'Lempar 20 kali, gabungkan data kelas.'], ['Penutup', '15 menit', 'Mana yang dari gen, mana yang dari lingkungan?']],
    miskonsepsi: [['Ibu yang menentukan anaknya laki-laki atau perempuan.', 'Yang membawa X atau Y adalah sel sperma.'], ['Sudah tiga perempuan, berikutnya pasti laki-laki.', 'Tiap kelahiran tetap 50%.'], ['Orang tua A dan B tidak mungkin punya anak O.', 'Mungkin, kalau AO dan BO.']],
    tanya: [['Kenapa golongan darahku beda dengan ayah dan ibu?', 'Itu wajar. Jawab dengan contoh AO × BO. Jangan mengusut data keluarga siswa di kelas.'], ['Kembar beda jenis kelamin kok bisa?', 'Itu dua sel telur yang berbeda.'], ['Tinggi badan bisa ditambah?', 'Gen memberi rentang, gizi dan tidur menentukan letaknya di rentang itu.']],
    atas: 'Tentukan genotipe semua anggota keluarga rekaan dari golongan darah tiga generasi.', bawah: 'Pakai kartu huruf A, B, O yang dibalik lalu dipasangkan.'
  },
  {
    perangkat: 'P5 - LKPD 4.5 Silsilah dan Kelainan Genetik', video: '', siapkan: 'Silsilah keluarga rekaan di karton, kartu kasus, spidol',
    inti: 'Kelainan genetik diturunkan, tidak menular, dan bukan aib.',
    alur: [['Pembuka', '10 menit', 'Sepakati aturan: tidak menunjuk teman atau keluarga siapa pun.'], ['Pembawa', '25 menit', 'Aa × Aa dan artinya 25%.'], ['Silsilah', '30 menit', 'Kelompok mengisi genotipe keluarga rekaan.'], ['Kromosom X', '20 menit', 'Kenapa lebih sering pada laki-laki?'], ['Penutup', '15 menit', 'Rancang grafik yang bisa dibaca penyandang buta warna. Terbitkan T2.']],
    miskonsepsi: [['Albino menular.', 'Tidak. Penyebabnya gen.'], ['Anaknya albino berarti orang tuanya albino.', 'Keduanya bisa tampak normal sebagai pembawa.'], ['Buta warna melihat hitam putih.', 'Kebanyakan hanya sulit membedakan merah dan hijau.']],
    tanya: [['Bisa disembuhkan?', 'Sebagian bisa dikendalikan, misalnya hemofilia dengan obat pembeku. Terapi gen mulai dipakai untuk beberapa penyakit.'], ['Kenapa kulit albino harus dilindungi?', 'Tanpa pigmen, kulit dan mata mudah rusak oleh sinar matahari.'], ['Talasemia itu apa?', 'Kelainan sel darah merah yang diturunkan. Pembawa bisa diketahui lewat pemeriksaan darah.']],
    atas: 'Buat silsilah tiga generasi untuk buta warna yang tidak bertentangan dengan aturan kromosom X.', bawah: 'Beri silsilah yang sebagian genotipenya sudah terisi.'
  },
  {
    perangkat: 'P6 - LKPD 4.6 Bioteknologi Konvensional', video: '', siapkan: 'Ragi roti, gula, tepung, air bersuhu 10 °C, 35 °C, dan 65 °C, botol dan balon, penggaris, termometer. Atau kedelai dan ragi tempe',
    inti: 'Mikroba bekerja paling baik pada suhu tertentu, dan hasil kerjanya bisa diukur.',
    alur: [['Fenomena', '10 menit', 'Balon di mulut botol ragi mengembang sendiri.'], ['Percobaan', '40 menit', 'Tiga suhu, ukur keliling balon tiap 5 menit.'], ['Grafik', '25 menit', 'Gambar ketiga garisnya.'], ['Pembelahan', '20 menit', 'Hitung 2, 4, 8, sampai 2 jam.'], ['Penutup', '15 menit', 'Pembagian tugas proyek tempe untuk dibawa minggu depan.']],
    miskonsepsi: [['Semua jamur dan bakteri merugikan.', 'Banyak makanan kita dibuat olehnya.'], ['Makin panas makin cepat.', 'Di atas batasnya ragi mati.'], ['Adonan mengembang karena udara dari luar.', 'Gasnya dibuat ragi dari gula.']],
    tanya: [['Kenapa tempe dibungkus daun pisang?', 'Udaranya masuk secukupnya dan daunnya kadang membawa jamur tempe.'], ['Yoghurt baik untuk apa?', 'Bakterinya membantu pencernaan, dan gula susunya berkurang.'], ['Pliek u termasuk bioteknologi?', 'Ya. Kelapa difermentasi berhari-hari oleh mikroba alami.']],
    atas: 'Rancang percobaan untuk menguji pengaruh garam pada ragi, lengkap dengan variabelnya.', bawah: 'Sediakan tabel dan sumbu grafik yang sudah jadi. Air panas dituang oleh guru.'
  },
  {
    perangkat: 'P7 - LKPD 4.7 Bioteknologi Modern', video: '', siapkan: 'Dua warna pita kertas dan selotip untuk model plasmid, artikel pendek pro dan kontra',
    inti: 'Bioteknologi modern mengatur gen atau sel di laboratorium. Manfaat dan risikonya harus ditimbang dengan data.',
    alur: [['Fenomena', '10 menit', 'Kenapa bakteri mau membuat insulin?'], ['Model kertas', '30 menit', 'Gunting pita plasmid, tempelkan pita gen, sambung lagi.'], ['Kultur jaringan', '20 menit', 'Hitung banyak bibit tiap bulan.'], ['Diskusi', '40 menit', 'Kelompok setuju dan tidak setuju menyusun tiga alasan berdata.'], ['Penutup', '20 menit', 'Terbitkan T3 dan cek akhir bab.']],
    miskonsepsi: [['Makan makanan rekayasa mengubah gen kita.', 'DNA dicerna seperti zat lain.'], ['Kultur jaringan sama dengan rekayasa genetika.', 'Gennya tidak diubah, hanya diperbanyak.'], ['Bioteknologi modern pasti berbahaya atau pasti aman.', 'Diuji satu per satu.']],
    tanya: [['Bisa membuat manusia super?', 'Mengubah gen bayi dilarang di banyak negara, karena risikonya belum diketahui.'], ['Vaksin termasuk bioteknologi?', 'Ya. Beberapa dibuat dengan ragi atau sel yang direkayasa.'], ['Kenapa buah tanpa biji bisa ada?', 'Umumnya dari persilangan yang membuat kromosomnya tidak bisa berpasangan, lalu diperbanyak dengan stek.']],
    atas: 'Tulis pendapat satu halaman dengan dua sumber data tentang tanaman tahan hama.', bawah: 'Urutkan lima gambar tahap penyisipan gen, lalu ceritakan dengan kata sendiri.'
  }
];

export default { id: 'ipa9-4', bekal, paket };
