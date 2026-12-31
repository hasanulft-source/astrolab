// IPA IX, Bab 1: bekal mengajar tiap pertemuan dan paket tugas T1–T2. Hanya diunduh aplikasi guru.
// Paketnya ditulis di uji/tulis-paket9.py. LKPD-nya ada di folder 06 IPA IX/BAB 01 milik guru.
import paket from './ipa9-1.tugas.json';

const LKPD = ['P1 - LKPD 1.1 Sistem Saraf', 'P2 - LKPD 1.2 Gerak Refleks dan Waktu Reaksi', 'P3 - LKPD 1.3 Alat Indra', 'P4 - LKPD 1.4 Hormon dan Gula Darah', 'P5 - LKPD 1.5 Homeostasis'];
const L = n => LKPD[n - 1];
const bekal = [
  {
    perangkat: L(1), video: '', siapkan: 'Kawat bulu atau tali untuk model neuron, gambar otak, stopwatch',
    inti: 'Kabar masuk lewat saraf sensorik, diolah di pusat, perintah keluar lewat saraf motorik.',
    alur: [['Fenomena', '10 menit', 'Rantai remas tangan: satu kelas berpegangan, hitung lama pesannya sampai ke ujung.'], ['Hitung', '20 menit', 'Bagi waktunya dengan banyak siswa untuk mendapat waktu tiap orang.'], ['Model neuron', '35 menit', 'Buat dari kawat bulu, beri label.'], ['Bagian otak', '25 menit', 'Cocokkan kegiatan dengan bagian otaknya.'], ['Penutup', '15 menit', 'Hitung waktu impuls dari kaki ke otak.']],
    miskonsepsi: [['Impuls sama dengan listrik di kabel.', 'Mirip, tetapi dibuat oleh ion yang keluar masuk sel.'], ['Kita hanya memakai 10% otak.', 'Semua bagiannya bekerja.'], ['Saraf hanya ada di otak.', 'Ada di seluruh tubuh.']],
    tanya: [['Kenapa kesemutan?', 'Saraf dan pembuluh darahnya tertekan. Begitu tekanannya hilang, sinyalnya kacau sebentar.'], ['Sel saraf bisa tumbuh lagi?', 'Di saraf tepi kadang bisa, sangat lambat. Di otak dan sumsum tulang belakang sangat sulit.'], ['Kopi bekerja di mana?', 'Kafein menahan sinyal kantuk di otak. Lelahnya sendiri tidak hilang.']],
    atas: 'Rancang percobaan rantai tangan yang hasilnya lebih teliti, lalu hitung kelajuannya.', bawah: 'Beri gambar neuron dengan kotak label yang tinggal ditempel.'
  },
  {
    perangkat: L(2), video: '', siapkan: 'Penggaris 30 cm untuk tiap pasangan, tabel data, kertas grafik',
    inti: 'Refleks lebih cepat karena jalurnya lebih pendek.',
    alur: [['Fenomena', '8 menit', 'Tangan menyentuh panci panas.'], ['Jalur', '20 menit', 'Gambar jalur refleks dan sadar dengan dua warna.'], ['Penggaris jatuh', '45 menit', 'Lima kali tiap siswa, ubah jarak menjadi waktu dengan tabel.'], ['Olah data', '25 menit', 'Rata-rata, lalu bandingkan tangan kanan dan kiri.'], ['Penutup', '12 menit', 'Hitung jarak motor selama waktu reaksi. Terbitkan T1.']],
    miskonsepsi: [['Menangkap penggaris itu refleks.', 'Itu gerak sadar, karena mata melihat lalu otak memutuskan.'], ['Jarak setengah berarti waktu setengah.', 'Penggaris jatuh makin cepat, jadi pakai tabel.'], ['Refleks tidak melibatkan saraf pusat.', 'Sumsum tulang belakang termasuk saraf pusat.']],
    tanya: [['Bisa tidak refleks dilatih?', 'Waktu reaksi gerak sadar bisa sedikit membaik. Refleks sederhana hampir tidak berubah.'], ['Kenapa dokter mengetuk lutut?', 'Untuk memeriksa jalur saraf ke sumsum tulang belakang.'], ['Alat di HP sama tepat dengan penggaris?', 'Tidak persis. Layar sentuh menambah sedikit keterlambatan, jadi pakai untuk membandingkan diri sendiri.']],
    atas: 'Uji satu variabel, misalnya sambil diajak bicara, dan buat kesimpulan dari grafiknya.', bawah: 'Beri tabel jarak dan waktu yang sudah jadi. Fokus pada rata-rata.'
  },
  {
    perangkat: L(3), video: '', siapkan: 'Cermin, senter kecil, kapas, garam, gula, tiga wadah air hangat, biasa, dan dingin, penggaris. Bagian C bisa memakai Lab Bola Mata dengan LKPD 1.3 versi Lab',
    inti: 'Indra menangkap, otak yang mengartikan. Reseptor yang rusak sering tidak pulih.',
    alur: [['Fenomena', '10 menit', 'Tutup mata satu menit, tulis semua yang ditangkap.'], ['Pupil', '15 menit', 'Amati pupil teman saat ruangan digelapkan. Senter tidak diarahkan ke mata.'], ['Tiga wadah air', '20 menit', 'Tangan bisa tertipu suhu.'], ['Dua titik', '30 menit', 'Ukur kepekaan jari dan lengan dengan ujung tumpul.'], ['Penutup', '25 menit', 'Hitung batas aman bunyi earphone.']],
    miskonsepsi: [['Ada peta rasa di lidah.', 'Semua bagian bisa mengecap semua rasa.'], ['Wortel menyembuhkan rabun jauh.', 'Vitamin A penting, tetapi tidak mengubah bentuk bola mata.'], ['Kulit bisa mengukur suhu.', 'Kulit menilai perubahan.']],
    tanya: [['Buta warna masuk ke mana?', 'Sel kerucut di retina. Hubungkan dengan Bab 4.'], ['Kenapa telinga berdenging sesudah konser?', 'Sel rambutnya kelelahan. Kalau sering, rusaknya menetap.'], ['Membaca sambil tiduran merusak mata?', 'Yang jelas membuat lelah. Jarak baca dan cahaya yang lebih menentukan.']],
    atas: 'Turunkan rumus batas aman bunyi dari tabel dan hitung untuk 103 dB.', bawah: 'Pakai tabel yang tinggal dilanjutkan: 8, 4, 2, 1.'
  },
  {
    perangkat: L(4), video: '', siapkan: 'Grafik gula darah, label minuman kemasan, kartu kelenjar dan hormon',
    inti: 'Hormon adalah pesan lewat darah. Gula darah dijaga oleh dua hormon yang berlawanan.',
    alur: [['Fenomena', '10 menit', 'Jantung masih berdebar lima menit sesudah kaget.'], ['Kartu hormon', '25 menit', 'Cocokkan kelenjar, hormon, dan tugasnya.'], ['Grafik', '35 menit', 'Bandingkan dua kurva gula darah.'], ['Label', '25 menit', 'Hitung gula dalam satu botol minuman.'], ['Penutup', '15 menit', 'Apa yang bisa diubah minggu ini?']],
    miskonsepsi: [['Diabetes hanya penyakit orang tua.', 'Tipe 1 sering muncul pada anak dan remaja.'], ['Insulin itu gula.', 'Insulin adalah hormon yang memasukkan gula ke sel.'], ['Hormon hanya soal pubertas.', 'Ada puluhan hormon yang bekerja setiap hari.']],
    tanya: [['Boleh memeriksa gula darah di kelas?', 'Jangan. Ada risiko jarum dan data kesehatan siswa. Pakai data rekaan.'], ['Kenapa penyandang diabetes membawa permen?', 'Untuk menolong saat gula darahnya terlalu rendah.'], ['Suntik insulin membuat ketagihan?', 'Tidak. Tubuhnya memang memerlukannya.']],
    atas: 'Jelaskan kurva orang ketiga yang gula darahnya turun terlalu rendah.', bawah: 'Pakai gambar pintu dan kunci untuk sel dan insulin.'
  },
  {
    perangkat: L(5), video: '', siapkan: 'Termometer badan, stopwatch, kain basah, kipas, tabel denyut nadi',
    inti: 'Tubuh melawan perubahan sampai kembali seimbang.',
    alur: [['Fenomena', '10 menit', 'Suhu udara berubah, suhu tubuh tetap.'], ['Percobaan', '35 menit', 'Ukur denyut nadi sebelum dan sesudah lompat 1 menit, lalu tiap menit.'], ['Grafik', '25 menit', 'Gambar pemulihannya.'], ['Umpan balik', '20 menit', 'Gambar lingkaran umpan balik suhu.'], ['Penutup', '15 menit', 'Terbitkan T2 dan cek akhir bab.']],
    miskonsepsi: [['Homeostasis berarti tidak berubah sama sekali.', 'Naik turun sedikit di sekitar nilai yang wajar.'], ['Keringat keluar untuk membuang kotoran.', 'Tugas utamanya mendinginkan.'], ['Demam selalu harus diturunkan segera.', 'Demam bagian dari perlawanan tubuh. Demam tinggi atau lama perlu diperiksa dokter.']],
    tanya: [['Siswa asma boleh ikut lompat?', 'Beri pilihan mencatat data. Jangan memaksa.'], ['Kenapa urine kuning tua?', 'Tubuh kekurangan air, jadi airnya dihemat.'], ['Berapa liter harus minum?', 'Berbeda tiap orang. Sekitar 2 L sehari untuk remaja, lebih banyak saat panas atau olahraga.']],
    atas: 'Bandingkan laju pemulihan denyut dua orang dengan kemiringan grafiknya.', bawah: 'Beri lingkaran umpan balik yang sebagian kotaknya sudah terisi.'
  }
];

export default { id: 'ipa9-1', bekal, paket };
