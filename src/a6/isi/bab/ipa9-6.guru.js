// IPA IX, Bab 6: bekal mengajar tiap pertemuan dan paket tugas T1–T2. Hanya diunduh aplikasi guru.
// Paketnya ditulis di uji/tulis-paket9.py. LKPD-nya ada di folder 06 IPA IX/BAB 06 milik guru.
import paket from './ipa9-6.tugas.json';

const bekal = [
  {
    perangkat: 'P1 - LKPD 6.1 Kesehatan Lingkungan', video: '', siapkan: 'Senter, lembar periksa jentik, kertas pH atau indikator kunyit, contoh air dari tiga tempat',
    inti: 'Penyakit bisa dicegah dari lingkungannya, dan pencegahannya bisa diukur.',
    alur: [['Fenomena', '10 menit', 'Berapa siswa yang keluarganya pernah kena DBD? Cukup jumlahnya, tanpa menyebut nama.'], ['Periksa jentik', '40 menit', 'Berkeliling sekolah, catat tiap tempat yang menampung air.'], ['Hitung ABJ', '25 menit', 'Pakai data sekolah, bandingkan dengan 95%.'], ['Uji air', '25 menit', 'Ukur pH tiga contoh air. Airnya jangan dicicipi.'], ['Penutup', '15 menit', 'Tentukan tempat yang harus dikuras minggu ini.']],
    miskonsepsi: [['Nyamuk DBD hidup di got yang kotor.', 'Aedes lebih suka air bersih yang tenang.'], ['Air jernih pasti aman.', 'Bakteri tidak terlihat.'], ['DBD menular lewat bersentuhan.', 'Perantaranya nyamuk.']],
    tanya: [['Menguras tiap berapa hari?', 'Paling lama seminggu sekali, sebelum jentik menjadi nyamuk.'], ['Kenapa sasarannya 95%, bukan 100%?', 'Itu batas yang dipakai program kesehatan. Makin dekat 100% makin baik.'], ['Leptospirosis itu apa?', 'Penyakit bakteri dari kencing tikus, biasanya masuk lewat luka saat banjir.']],
    atas: 'Buat peta jentik sekolah dan usulkan urutan tempat yang ditangani.', bawah: 'Beri lembar periksa dengan gambar tempat yang harus dilihat.'
  },
  {
    perangkat: 'P2 - LKPD 6.2 Pemanasan Global', video: '', siapkan: 'Dua gelas, plastik bening, dua termometer, lampu atau sinar Matahari, grafik suhu Bumi',
    inti: 'Gas rumah kaca diperlukan, tetapi kelebihannya membuat Bumi makin panas.',
    alur: [['Fenomena', '10 menit', 'Kenapa mobil yang diparkir terasa seperti oven?'], ['Percobaan', '35 menit', 'Ukur suhu gelas tertutup dan terbuka tiap 2 menit.'], ['Grafik', '25 menit', 'Gambar kedua garisnya dan hitung selisihnya.'], ['Data dunia', '25 menit', 'Baca grafik suhu dan CO₂, hitung persen kenaikannya.'], ['Penutup', '15 menit', 'Cuaca atau iklim? Kelompokkan kalimatnya. Terbitkan T1 sesudah pertemuan berikutnya.']],
    miskonsepsi: [['Efek rumah kaca selalu buruk.', 'Tanpanya Bumi membeku.'], ['Gedung kaca menyebabkan efek rumah kaca.', 'Itu perumpamaan dari rumah tanaman.'], ['Lubang ozon membuat Bumi panas.', 'Ozon berhubungan dengan sinar ultraviolet.']],
    tanya: [['Percobaan gelas sama persis dengan Bumi?', 'Tidak. Gelas menahan panas terutama dengan menahan aliran udara. Pakai sebagai perumpamaan.'], ['Berapa CO₂ sekarang?', 'Lebih dari 420 ppm dan naik tiap tahun. Cek angka terbarunya sebelum mengajar.'], ['Kenapa hari ini malah dingin?', 'Itu cuaca. Iklim dilihat dari puluhan tahun.']],
    atas: 'Hitung laju kenaikan CO₂ tiap tahun dari dua titik di grafik, lalu perkirakan tahun mencapai 560 ppm.', bawah: 'Urutkan empat gambar perjalanan panas, lalu ceritakan.'
  },
  {
    perangkat: 'P3 - LKPD 6.3 Krisis Energi', video: '', siapkan: 'Kacang atau kancing 60 butir sebagai cadangan, tabel, berita tentang kelangkaan bahan bakar',
    inti: 'Cadangan yang terbatas bisa diperpanjang dengan hemat dan mengganti sumbernya.',
    alur: [['Fenomena', '10 menit', 'Antrean panjang di pom bensin.'], ['Permainan cadangan', '30 menit', 'Ambil kancing tiap ronde. Kapan habis kalau pengambilannya naik?'], ['Hitung', '30 menit', 'Umur cadangan pada tiga keadaan.'], ['Rambatan', '20 menit', 'Gambar akibat berantai langkanya solar.'], ['Penutup', '15 menit', 'Terbitkan T1.']],
    miskonsepsi: [['Energi habis karena hukum kekekalan energi salah.', 'Energinya tidak hilang, tetapi berubah menjadi bentuk yang sulit dipakai lagi.'], ['Krisis energi hanya soal listrik.', 'Bahan bakar untuk angkutan dan memasak juga.'], ['Energi terbarukan tidak terbatas setiap saat.', 'Bergantung cuaca dan tempat.']],
    tanya: [['Cadangan Indonesia tinggal berapa tahun?', 'Angkanya sering diperbarui. Cari data Kementerian ESDM terbaru, jangan pakai angka di soal.'], ['Kenapa tidak langsung semua diganti?', 'Perlu biaya, jaringan, dan penyimpanan.'], ['Biodiesel sawit termasuk terbarukan?', 'Ya, tetapi perlu dilihat apakah kebunnya membuka hutan.']],
    atas: 'Hitung umur cadangan kalau pemakaian naik 5% tiap tahun, selama lima tahun pertama.', bawah: 'Pakai angka cadangan yang habis dibagi, dan alat di Astrolab.'
  },
  {
    perangkat: 'P4 - LKPD 6.4 Ketersediaan Pangan', video: '', siapkan: 'Data luas sawah dan penduduk kecamatan dari BPS, timbangan, sisa makanan kantin sehari',
    inti: 'Pangan cukup ditentukan lahan, hasil panen, penduduk, dan yang terbuang.',
    alur: [['Fenomena', '10 menit', 'Bandingkan foto lama dan baru sawah di dekat sekolah.'], ['Hitung', '35 menit', 'Beras yang tersedia dan diperlukan.'], ['Timbang sisa', '25 menit', 'Timbang sisa makanan, hitung sebulan.'], ['Debat', '25 menit', 'Menambah sawah atau mengurangi yang terbuang?'], ['Penutup', '15 menit', 'Susun menu sehari tanpa nasi yang tetap bergizi.']],
    miskonsepsi: [['Kenyang berarti cukup gizi.', 'Perlu protein, sayur, dan buah juga.'], ['Belum makan nasi berarti belum makan.', 'Sagu, ubi, dan jagung juga sumber karbohidrat.'], ['Pupuk makin banyak makin baik.', 'Kelebihannya mencemari air dan menghasilkan N₂O.']],
    tanya: [['Angka 100 kg itu benar?', 'Pengandaian supaya hitungannya mudah. Data BPS bisa dipakai untuk angka sebenarnya.'], ['Tanaman rekayasa bisa jadi jalan keluar?', 'Bisa membantu. Hubungkan dengan Bab 4: diuji dan ditimbang risikonya.'], ['Kenapa makanan yang dibuang berhubungan dengan iklim?', 'Sampah yang membusuk menghasilkan metana.']],
    atas: 'Pakai data BPS kecamatan, tentukan apakah berasnya cukup dan berapa kekurangannya.', bawah: 'Beri tabel hitung bertahap: luas, hasil, terbuang, sisa.'
  },
  {
    perangkat: 'P5 - LKPD 6.5 Aksi Lingkungan', video: '', siapkan: 'Timbangan, lembar rencana aksi, kertas grafik, izin sekolah untuk aksinya',
    inti: 'Aksi yang baik kecil, jelas, dan diukur sebelum serta sesudahnya.',
    alur: [['Pilih masalah', '20 menit', 'Tiap kelompok memilih satu masalah di sekolah.'], ['Data awal', '25 menit', 'Ukur hari ini juga.'], ['Tujuan', '20 menit', 'Tulis tujuan dengan angka, tempat, dan waktu.'], ['Rencana', '30 menit', 'Bagi tugas untuk dua minggu.'], ['Penutup', '15 menit', 'Terbitkan T2 dan cek akhir bab.']],
    miskonsepsi: [['Aksi harus besar supaya berarti.', 'Yang kecil dan terus dilakukan lebih terasa.'], ['Data yang jelek disembunyikan.', 'Justru itu bahan perbaikannya.'], ['Turun sekali berarti berhasil.', 'Lihat beberapa minggu dan pastikan bandingannya adil.']],
    tanya: [['Boleh memakai data dari internet?', 'Boleh untuk pembanding. Data aksinya harus diukur sendiri.'], ['Kalau hasilnya tidak berubah?', 'Tetap dinilai baik kalau datanya jujur dan sebabnya dibahas.'], ['Bagaimana menilai kelompok?', 'Nilai ketepatan ukur, cara membandingkan, dan kejelasan laporannya.']],
    atas: 'Tambahkan kelompok pembanding yang tidak mendapat aksi, lalu bandingkan hasilnya.', bawah: 'Pilih dari tiga aksi yang sudah disiapkan, lengkap dengan tabel datanya.'
  }
];

export default { id: 'ipa9-6', bekal, paket };
