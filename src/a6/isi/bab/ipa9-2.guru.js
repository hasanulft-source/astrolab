// IPA IX, Bab 2: bekal mengajar tiap pertemuan dan paket tugas T1–T2. Hanya diunduh aplikasi guru.
// Paketnya ditulis di uji/tulis-paket9.py. LKPD-nya ada di folder 06 IPA IX/BAB 02 milik guru.
import paket from './ipa9-2.tugas.json';

const LKPD = ['P1 - LKPD 2.1 Zat Aditif', 'P2 - LKPD 2.2 Batas Aman Zat Aditif', 'P3 - LKPD 2.3 Zat Adiktif', 'P4 - LKPD 2.4 Dampak Rokok dan Cara Menolak'];
const L = n => LKPD[n - 1];
const bekal = [
  {
    perangkat: L(1), video: '', siapkan: 'Bungkus makanan kosong dari rumah, kunyit, air sabun, kertas saring, kartu nama zat',
    inti: 'Zat aditif dinilai dari jenis dan takarannya, bukan dari alami atau buatannya.',
    alur: [['Fenomena', '10 menit', 'Dua mi kuning, mana yang memakai kunyit?'], ['Baca label', '35 menit', 'Tiap kelompok mencatat zat aditif dari lima bungkus.'], ['Uji kunyit', '25 menit', 'Teteskan air sabun pada kertas kunyit. Warnanya berubah merah bata.'], ['Kelompokkan', '25 menit', 'Alami atau buatan, dan apa tugasnya.'], ['Penutup', '15 menit', 'Buat diagram zat yang paling sering muncul.']],
    miskonsepsi: [['Yang buatan pasti berbahaya.', 'Yang diizinkan punya batas aman.'], ['Yang alami boleh sebanyaknya.', 'Gula dan garam pun ada batasnya.'], ['MSG merusak otak.', 'Belum ada buktinya. Yang dijaga kandungan natriumnya.']],
    tanya: [['Bisa menguji boraks di kelas?', 'Kertas kunyit berubah merah pada zat yang basa kuat, jadi bukan bukti pasti. Kepastiannya di laboratorium.'], ['CI 19140 itu apa?', 'Kode pewarna. Tartrazin.'], ['Kenapa harus ada nomor BPOM?', 'Tandanya sudah dinilai sebelum dijual.']],
    atas: 'Bandingkan dua merek yang sama jenisnya, lalu beri saran dengan data labelnya.', bawah: 'Sediakan daftar kata yang harus dicari di label.'
  },
  {
    perangkat: L(2), video: '', siapkan: 'Label minuman, gula pasir, timbangan dapur, gelas bening, timbangan badan (dipakai sukarela)',
    inti: 'Batas aman mengikuti massa tubuh: B = a × m.',
    alur: [['Fenomena', '10 menit', 'Berapa sendok gula dalam sebotol teh?'], ['Timbang gula', '30 menit', 'Tiap kelompok menimbang gula sesuai label ke dalam gelas.'], ['Hitung batas', '30 menit', 'Pakai massa tubuh rekaan yang dibagikan guru.'], ['Bandingkan', '25 menit', 'Susun lima minuman dari yang gulanya paling banyak.'], ['Penutup', '15 menit', 'Tulis satu pilihan yang mau diubah minggu ini. Terbitkan T1.']],
    miskonsepsi: [['Batas asupan harus dihabiskan.', 'Itu batas atas, bukan kebutuhan.'], ['Angka di label berlaku untuk sebotol.', 'Sering hanya untuk satu sajian.'], ['Lewat batas sekali langsung sakit.', 'Batasnya dihitung untuk asupan setiap hari dalam waktu lama.']],
    tanya: [['Boleh memakai massa tubuh siswa?', 'Lebih baik memakai angka rekaan. Massa tubuh bisa membuat sebagian siswa malu.'], ['Berapa batas sebenarnya untuk benzoat?', 'Berbeda menurut lembaga dan bisa diperbarui. Angka di materi adalah pengandaian.'], ['Diet tanpa gula sama sekali?', 'Tidak perlu. Yang dijaga gula tambahan, bukan buah.']],
    atas: 'Hitung asupan satu zat dari beberapa makanan sekaligus dalam sehari.', bawah: 'Beri tabel: batas tiap kg, massa, hasil kali, isi tiap bungkus, hasil bagi.'
  },
  {
    perangkat: L(3), video: '', siapkan: 'Kartu kasus rekaan, nomor layanan di papan, kotak pertanyaan tanpa nama',
    inti: 'Ketergantungan mengubah kerja otak, dan bisa ditolong.',
    alur: [['Pembuka', '10 menit', 'Sepakati: tidak menyebut nama siapa pun dari lingkungan kita.'], ['Aditif atau adiktif', '15 menit', 'Kelompokkan contoh.'], ['Otak', '25 menit', 'Urutkan terjadinya ketergantungan.'], ['Kasus', '35 menit', 'Tiap kelompok membahas satu cerita dan bantuannya.'], ['Penutup', '15 menit', 'Jawab pertanyaan dari kotak.']],
    miskonsepsi: [['Orang ketergantungan karena lemah niat.', 'Otaknya sudah berubah, jadi perlu bantuan.'], ['Obat dokter pasti tidak membuat ketergantungan.', 'Sebagian bisa, karena itu diawasi.'], ['Mencoba sekali tidak apa-apa.', 'Risikonya sudah ada sejak pertama, terutama pada remaja.']],
    tanya: [['Ada siswa yang bercerita keluarganya memakai. Bagaimana?', 'Dengarkan di tempat tertutup, jangan dibahas di kelas, lalu libatkan guru BK.'], ['Ditanya cara memakainya?', 'Jawab pendek bahwa itu tidak dibahas, lalu kembali ke dampak dan bantuannya.'], ['Ganja kan tanaman?', 'Banyak racun juga berasal dari tanaman. Di Indonesia ganja termasuk narkotika golongan I.']],
    atas: 'Buat poster dengan satu data yang jelas sumbernya.', bawah: 'Pakai kartu gambar untuk mengurutkan tahap ketergantungan.'
  },
  {
    perangkat: L(4), video: '', siapkan: 'Botol plastik, kapas, balon untuk model paru-paru (tanpa menyalakan rokok), kalkulator, kartu peran',
    inti: 'Menolak adalah keterampilan yang bisa dilatih, dan angkanya mendukung keputusan itu.',
    alur: [['Fenomena', '10 menit', 'Berapa yang bisa dibeli dari uang rokok setahun?'], ['Hitung', '30 menit', 'Biaya sebulan, setahun, dan lima tahun.'], ['Data', '25 menit', 'Baca tabel kemampuan paru-paru.'], ['Bermain peran', '30 menit', 'Latih empat cara menolak secara berpasangan.'], ['Penutup', '15 menit', 'Terbitkan T2 dan cek akhir bab.']],
    miskonsepsi: [['Rokok filter aman.', 'Zat berbahayanya tetap masuk.'], ['Vape hanya uap air.', 'Umumnya berisi nikotin dan zat lain.'], ['Sudah lama merokok, percuma berhenti.', 'Manfaatnya tetap ada pada umur berapa pun.']],
    tanya: [['Ayah saya merokok, bagaimana?', 'Ajak siswa menyampaikan dengan sopan, misalnya meminta tidak merokok di dalam rumah. Jangan menyalahkan orang tuanya.'], ['Kalau siswa mengaku sudah merokok?', 'Hargai kejujurannya. Tawarkan guru BK dan layanan 0800-177-6565.'], ['Boleh memperagakan dengan menyalakan rokok?', 'Jangan. Pakai gambar atau video.']],
    atas: 'Hitung biaya merokok sepuluh tahun kalau harganya naik 10% tiap tahun.', bawah: 'Sediakan naskah pendek untuk bermain peran.'
  }
];

export default { id: 'ipa9-2', bekal, paket };
