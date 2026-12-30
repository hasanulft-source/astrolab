// IPA VIII, Bab 5: bekal mengajar tiap pertemuan dan paket tugas T1–T4. Hanya diunduh aplikasi guru.
// Paketnya dibuat dari berkas Excel di folder perangkat ajar dengan uji/buat-paket.py.
import paket from './ipa8-5.tugas.json';

const bekal = [
  {
    perangkat: 'LKPD 5.1, 3 JP', video: 'Episode 6, Box Jadi Bandul', siapkan: 'Benang, mur atau anak kunci, statif atau gagang pintu, penggaris, stopwatch HP',
    inti: 'Periode adalah waktu satu getaran, frekuensi adalah banyak getaran tiap sekon. Pada bandul, yang mengatur periode panjang talinya, bukan bebannya.',
    alur: [['Pemantik', '10 menit', 'Episode 6. Dari mana sampai mana yang disebut satu ayunan?'], ['Ukur', '45 menit', 'Bagian A: 10 ayunan untuk tali 20, 40, 60, dan 80 cm.'], ['Gambar', '20 menit', 'Grafik periode terhadap panjang tali. Tanyakan apakah garisnya lurus.'], ['Hitung', '35 menit', 'Bagian B dan C.'], ['Penutup', '10 menit', 'Tebakan tentang getaran di ujung tali.']],
    miskonsepsi: [['Dari A ke C sudah satu getaran.', 'Suruh satu siswa berjalan dari dinding ke dinding. Kapan ia kembali ke keadaan semula?'], ['Beban lebih berat, ayunannya lebih cepat.', 'Pakai tali yang sama, ganti satu mur dengan tiga mur. Ukur lagi.'], ['Tali dua kali lebih panjang, periodenya dua kali.', 'Bandingkan data 20 cm dan 80 cm. Talinya 4 kali, periodenya hanya 2 kali.']],
    tanya: [['Kenapa diukur 10 ayunan, bukan satu?', 'Jari kita terlambat menekan stopwatch sekitar 0,2 s. Kalau dibagi 10, kesalahannya ikut mengecil.'], ['Kenapa simpangannya harus kecil?', 'Rumus bandul yang sederhana hanya berlaku untuk simpangan kecil, kira-kira di bawah 15°.'], ['Bandul berhenti sendiri, energinya ke mana?', 'Berubah menjadi panas karena gesekan dengan udara dan di titik gantungnya.']],
    atas: 'Cari panjang tali yang periodenya tepat 1 s. Tebak dulu dari grafik, lalu uji.', bawah: 'Hitung ayunan sambil bersuara dan tulis T = t / 10 dulu. Frekuensi menyusul.'
  },
  {
    perangkat: 'LKPD 5.2, 2 JP', video: 'Episode 7, Box Bikin Ombak', siapkan: 'Tali 4 m, slinki, meteran, pita kecil untuk ditempel di tali',
    inti: 'Gelombang memindahkan energi, bukan zatnya. Cepat rambat sama dengan panjang gelombang dikali frekuensi.',
    alur: [['Pemantik', '8 menit', 'Episode 7. Talinya pindah atau bentuknya yang berjalan?'], ['Amati', '22 menit', 'Bagian A. Tempel pita di tengah tali dan perhatikan geraknya.'], ['Hitung dan gambar', '35 menit', 'Bagian B: λ, f, lalu v. Grafik λ terhadap f.'], ['Penutup', '15 menit', 'Latihan bagian C.']],
    miskonsepsi: [['Zatnya ikut berjalan bersama gelombang.', 'Lihat pita di tali. Pitanya hanya naik turun.'], ['Digetarkan lebih cepat, gelombangnya juga merambat lebih cepat.', 'Cepat rambat ditentukan talinya. Kalau frekuensinya naik, panjang gelombangnya yang mengecil.'], ['Panjang gelombang itu tinggi bukitnya.', 'Ukur mendatar, dari puncak ke puncak. Tingginya disebut amplitudo.']],
    tanya: [['Gelombang laut itu transversal?', 'Di permukaan, air bergerak melingkar, gabungan naik turun dan maju mundur. Di SMP boleh dianggap transversal.'], ['Kenapa ombak pecah di pantai?', 'Air makin dangkal, bagian bawah gelombang melambat, sehingga puncaknya terguling ke depan.'], ['Cahaya merambat lewat apa di ruang hampa?', 'Cahaya tidak perlu perantara. Itu sebabnya sinar Matahari sampai ke Bumi.']],
    atas: 'Rekam gelombang tali dengan video gerak lambat, ukur λ dan f, lalu hitung cepat rambatnya.', bawah: 'Selalu dua langkah: hitung λ dari panjang tali, hitung f dari waktu. Baru dikalikan.'
  },
  {
    perangkat: 'LKPD 5.3, 3 JP', video: 'Episode 8, Box Teriak di Tebing', siapkan: 'Aplikasi pembangkit nada, pelantang suara, aplikasi pengukur desibel kalau ada',
    inti: 'Bunyi butuh perantara dan bisa dipantulkan. Jarak pemantul d = v × t / 2, karena bunyinya pergi dan pulang.',
    alur: [['Pemantik', '10 menit', 'Episode 8. Kenapa suara Box kembali?'], ['Uji pendengaran', '25 menit', 'Bagian A. Mulai dari volume kecil, naikkan frekuensinya perlahan.'], ['Sonar', '45 menit', 'Bagian B: hitung kedalaman, lalu gambar profil dasar laut.'], ['Kebisingan', '25 menit', 'Bagian C. Diskusikan knalpot dan pelantang telinga.'], ['Penutup', '15 menit', 'Terbitkan T1.']],
    miskonsepsi: [['Waktu gema langsung dikali cepat rambat.', 'Peragakan: satu siswa berjalan ke dinding lalu kembali. Berapa kali jarak itu ia tempuh?'], ['Bunyi paling cepat di udara.', 'Ketuk ujung meja sambil menempelkan telinga di ujung lain. Lebih jelas mana?'], ['Bunyi keras berarti frekuensinya tinggi.', 'Tekan nada yang sama pelan dan keras. Nadanya tetap, kerasnya berubah. Kerasnya ditentukan amplitudo.']],
    tanya: [['Kenapa orang tua tidak mendengar nada tinggi?', 'Sel rambut di telinga dalam rusak sedikit demi sedikit, dan yang menangkap nada tinggi biasanya rusak lebih dulu.'], ['Bunyi ledakan di film luar angkasa itu salah?', 'Ya. Di ruang hampa bunyinya tidak merambat.'], ['Apa bedanya gema dan gaung?', 'Gema terdengar sesudah bunyi asli selesai. Gaung datang terlalu cepat, sehingga bertumpuk dengan bunyi aslinya.']],
    atas: 'Rancang cara mengukur cepat rambat bunyi memakai dinding sekolah, meteran, dan rekaman tepuk tangan.', bawah: 'Gambar kapal dan dasar laut, tulis waktu pergi dan waktu pulang. Pembagian 2 akan terlihat sendiri.'
  },
  {
    perangkat: 'LKPD 5.4, 2 JP', video: 'Episode 9, Box Mau Menangkap Ikan', siapkan: 'Tiga kartu berlubang, senter, gelas bening berisi air, pensil, CD bekas',
    inti: 'Cahaya merambat lurus, dipantulkan, dibiaskan, dan diuraikan. Indeks bias menunjukkan berapa kali cahaya melambat.',
    alur: [['Pemantik', '8 menit', 'Episode 9, lalu pensil di gelas air.'], ['Percobaan', '27 menit', 'Bagian A, tiga percobaan. Kelompok berputar tiap 8 menit.'], ['Hitung', '30 menit', 'Bagian B dan C.'], ['Penutup', '15 menit', 'Tebakan sendok. Minta siswa mencobanya di rumah.']],
    miskonsepsi: [['Sudut datang diukur dari cermin.', 'Gambar garis normal dulu, baru ukur sudutnya dari garis itu.'], ['Indeks bias besar berarti cahayanya lebih cepat.', 'Bandingkan air dan intan di tabel. n besar, lajunya kecil.'], ['Mata memancarkan cahaya ke benda.', 'Di ruangan yang benar-benar gelap, apakah kita bisa melihat? Cahaya harus datang dari benda ke mata.']],
    tanya: [['Warna di CD itu pembiasan?', 'Bukan. Alur halus di CD memantulkan tiap warna ke arah yang berbeda, namanya difraksi. Hasilnya sama-sama cahaya terurai.'], ['Kenapa jalan aspal panas tampak berair?', 'Udara panas di dekat aspal membelokkan cahaya langit ke mata kita. Namanya fatamorgana.'], ['Laju cahaya tepatnya berapa?', '299.792 km/s di ruang hampa. Di SMP dibulatkan menjadi 300.000 km/s.']],
    atas: 'Ukur tinggi air dan kedalaman yang tampak pada gelas, lalu bandingkan hasil baginya dengan 1,33.', bawah: 'Hitung perbandingan yang mudah dulu: 300.000 / 150.000. Tanyakan artinya: berapa kali lebih lambat?'
  },
  {
    perangkat: 'LKPD 5.5, 3 JP', video: 'Episode 10, Box di Ruang Cermin', siapkan: 'Dua cermin datar, busur derajat, penghapus, sendok logam',
    inti: 'Banyak bayangan dua cermin ditentukan sudutnya. Pada cermin cekung, letak bayangan dihitung dari 1 / f = 1 / s + 1 / s′.',
    alur: [['Pemantik', '10 menit', 'Episode 10, lalu bercermin di kedua sisi sendok.'], ['Dua cermin', '35 menit', 'Bagian A. Benda harus tepat di tengah kedua cermin.'], ['Cermin cekung', '45 menit', 'Bagian B. Kerjakan satu contoh bersama, lalu tabel dan grafik.'], ['Latihan', '30 menit', 'Bagian C. Berkeliling dan periksa langkah membalik pecahan.']],
    miskonsepsi: [['1 / s′ dianggap sudah jawabannya.', 'Minta siswa menulis "s′ =" di baris terakhir setiap kali.'], ['1 / 10 − 1 / 30 = 1 / 20.', 'Tanya: 1 / 2 − 1 / 4 berapa? Penyebutnya harus disamakan dulu.'], ['Bayangan maya berarti tidak terlihat.', 'Bayangan di cermin datar maya, tetapi terlihat jelas. Yang tidak bisa adalah menangkapnya di layar.']],
    tanya: [['Kenapa pada 72° kadang terlihat jumlah yang berbeda?', '360 / 72 = 5, ganjil. Hasil rumusnya hanya pas kalau bendanya tepat di tengah.'], ['Kenapa kiri dan kanan tertukar di cermin?', 'Sebenarnya yang dibalik depan dan belakang. Kita merasa tertukar karena membayangkan diri kita berputar.'], ['Kompor surya memakai cermin apa?', 'Cekung. Panci diletakkan di titik fokusnya.']],
    atas: 'Cari jarak benda yang bayangannya diperbesar 3 kali untuk f = 12 cm. Ada dua jawaban, satu nyata dan satu maya.', bawah: 'Beri tabel KPK dan pilih soal yang penyebutnya kelipatan, misalnya 10 dan 30.'
  },
  {
    perangkat: 'LKPD 5.6, 2 JP', video: 'Episode 11, Box Membakar Kertas', siapkan: 'Lup, senter atau lilin, kertas putih sebagai layar, penggaris, spion bekas kalau ada',
    inti: 'Cermin cembung dan lensa cekung menyebarkan cahaya, cermin cekung dan lensa cembung mengumpulkannya. Rumusnya sama, tanda f yang berbeda.',
    alur: [['Pemantik', '8 menit', 'Episode 11 dan spion motor.'], ['Cermin cembung', '20 menit', 'Bagian A. Tekankan tanda minus pada f.'], ['Ukur fokus', '32 menit', 'Bagian B: tiga jarak benda, lalu rata-ratanya. Bisa juga di Lab Lensa dengan LKPD 5.6 versi Lab.'], ['Penutup', '20 menit', 'Latihan bagian C. Terbitkan T2.']],
    miskonsepsi: [['Cermin cembung dan lensa cembung sama sifatnya.', 'Lensa cembung mengumpulkan, cermin cembung menyebarkan. Uji keduanya dengan senter.'], ['Kalau separuh lensa ditutup, bayangannya tinggal separuh.', 'Tutup separuh lup dengan kertas. Bayangannya tetap utuh, hanya lebih redup.'], ['Mobil di spion jauh karena tampak kecil.', 'Bandingkan dengan menoleh ke belakang. Spion mengecilkan bayangannya.']],
    tanya: [['Hasil f tiap percobaan berbeda, salah?', 'Selisih 1 sampai 2 cm masih wajar. Sulit menentukan kapan bayangannya paling tajam.'], ['Kenapa layar proyektor gambarnya tidak terbalik?', 'Gambar di dalam proyektornya sengaja dibuat terbalik.'], ['Bolehkah siswa mencoba membakar kertas?', 'Hanya di luar ruangan, bersama guru, di atas alas tanah atau keramik, dengan air di dekatnya. Tidak ada yang melihat Matahari lewat lup.']],
    atas: 'Turunkan mengapa benda di 2f menghasilkan bayangan yang juga di 2f.', bawah: 'Pakai alat sinar di materi dulu. Tebak nyata atau maya, baru hitung.'
  },
  {
    perangkat: 'LKPD 5.7, 3 JP', video: 'Episode 12, Box Butuh Kacamata', siapkan: 'Penggaris, buku bacaan, kacamata minus dan plus kalau ada yang bersedia meminjamkan',
    inti: 'Kekuatan lensa adalah 100 / f. Rabun jauh dibantu lensa cekung, rabun dekat dibantu lensa cembung.',
    alur: [['Pemantik', '10 menit', 'Episode 12. Mana yang minus, mana yang plus?'], ['Ukur', '25 menit', 'Bagian A: titik dekat sendiri dan teman.'], ['Hitung', '45 menit', 'Bagian B: miopi, hipermetropi, lalu grafik kekuatan terhadap titik jauh.'], ['Latihan', '30 menit', 'Bagian C.'], ['Penutup', '10 menit', 'Kebiasaan menjaga mata.']],
    miskonsepsi: [['Mata minus berarti kekuatan matanya kurang.', 'Minus itu tanda lensanya. Mata miopi justru membelokkan cahaya terlalu kuat.'], ['Memakai kacamata membuat minus bertambah.', 'Minus bertambah karena bola mata memanjang saat masa tumbuh, bukan karena kacamatanya.'], ['Rabun dekat tidak bisa melihat dekat, jadi titik dekatnya kecil.', 'Titik dekat 100 cm artinya benda yang lebih dekat dari 100 cm kabur. Angkanya justru besar.']],
    tanya: [['Dari mana rumus P = 4 − 100 / PP?', 'Kacamata membuat benda di 25 cm tampak berada di titik dekatnya. 100 / 25 − 100 / PP, dan 100 / 25 = 4.'], ['Silinder itu apa?', 'Lengkung korneanya tidak sama ke segala arah, sehingga garis tegak dan mendatar tidak sama jelasnya.'], ['Titik jauh mata normal berapa?', 'Tak terhingga. Mata normal bisa melihat bintang dengan jelas.']],
    atas: 'Seorang kakek memakai lensa rangkap −1 dan +2 dioptri. Cari titik jauh dan titik dekat matanya.', bawah: 'Tanya dulu: yang kabur jauh atau dekat? Tentukan tandanya, baru hitung angkanya.'
  },
  {
    perangkat: 'LKPD 5.8, 2 JP', video: 'Episode 13, Box Jadi Detektif', siapkan: 'Lup, kamera HP, kertas putih, penggaris, bantalan stempel untuk sidik jari',
    inti: 'Mata dan kamera sama-sama membentuk bayangan nyata terbalik dengan lensa cembung. Perbesaran lup untuk mata santai adalah 25 / f.',
    alur: [['Pemantik', '8 menit', 'Episode 13, lalu lihat sidik jari sendiri dengan lup.'], ['Bandingkan', '22 menit', 'Bagian A: mata dan kamera.'], ['Ukur', '25 menit', 'Bagian B: fokus lup dari bayangan jendela, lalu perbesarannya.'], ['Penutup', '25 menit', 'Latihan bagian C.']],
    miskonsepsi: [['Pupil itu benda hitam di mata.', 'Pupil adalah lubang. Tampak hitam karena bagian dalam mata gelap.'], ['Mata memfokuskan dengan bergerak maju mundur.', 'Lensa mata berubah bentuk. Yang digeser lensa kamera.'], ['Lup yang lebih lebar memperbesar lebih banyak.', 'Yang menentukan jarak fokusnya. Lup kecil yang cembung bisa lebih kuat.']],
    tanya: [['Buku lain memakai M = 25 / f + 1. Mana yang benar?', 'Dua-duanya. Yang ditambah 1 untuk mata yang berakomodasi sekuat-kuatnya. Kita memakai mata santai.'], ['Kalau bayangan di retina terbalik, kenapa kita melihat tegak?', 'Otak yang mengartikannya sejak kita bayi.'], ['Kenapa mata merah di foto?', 'Lampu kilat memantul dari retina yang banyak pembuluh darahnya.']],
    atas: 'Buat kamera lubang jarum dari kotak sepatu, lalu bandingkan bagiannya dengan mata.', bawah: 'Lengkapi pasangan mata dan kamera dengan kartu yang dicocokkan, sebelum menghitung lup.'
  },
  {
    perangkat: 'LKPD 5.9, 3 JP', video: 'Episode 14, Box dari Sel ke Bulan', siapkan: 'Mikroskop, preparat epidermis bawang, dua lup berbeda fokus untuk teleskop sederhana',
    inti: 'Perbesaran mikroskop adalah hasil kali dua lensa. Perbesaran teleskop adalah hasil bagi dua fokus.',
    alur: [['Pemantik', '10 menit', 'Episode 14. Sama-sama dua lensa, apa bedanya?'], ['Mikroskop', '45 menit', 'Bagian A. Mulai dari objektif paling kecil.'], ['Teleskop', '35 menit', 'Bagian B. Coba rangkai dua lup di depan mata.'], ['Penutup', '30 menit', 'Latihan bagian C. Terbitkan T3.']],
    miskonsepsi: [['Perbesaran total dijumlahkan.', 'Objektif membesarkan 40 kali, hasilnya dibesarkan lagi 10 kali oleh okuler. Jadi dikalikan.'], ['Teleskop panjang pasti lebih kuat.', 'Bandingkan 100 cm dan 4 cm dengan 60 cm dan 2 cm di tabel LKPD.'], ['Perbesaran besar selalu lebih baik.', 'Bidang pandangnya menyempit dan gambarnya makin gelap. Cari dulu dengan objektif kecil.']],
    tanya: [['Kenapa teleskop di observatorium memakai cermin?', 'Cermin besar lebih mudah dibuat daripada lensa besar, dan tidak menguraikan warna.'], ['Kenapa bayangan di teleskop terbalik?', 'Lensa objektifnya membentuk bayangan nyata terbalik. Untuk melihat bintang tidak jadi masalah.'], ['Virus bisa dilihat dengan mikroskop sekolah?', 'Tidak. Ukurannya lebih kecil daripada panjang gelombang cahaya, jadi perlu mikroskop elektron.']],
    atas: 'Rangkai teleskop dari dua lup, ukur panjangnya, lalu bandingkan dengan f objektif + f okuler.', bawah: 'Pisahkan dua kolom di buku: mikroskop dikali, teleskop dibagi. Tulis satuannya di setiap angka.'
  },
  {
    perangkat: 'LKPD 5.10, dikerjakan mandiri', video: 'Episode 15, Box Membereskan Lab Optik', siapkan: 'Tidak ada alat khusus. Siswa memerlukan LKPD 5.1 sampai 5.9',
    inti: 'Kata kunci di soal menunjukkan rumusnya. Pertemuan ini tidak memakai jam sendiri.',
    alur: [['Di rumah', '20 menit', 'Isi peta rumus tanpa melihat catatan, lalu cocokkan.'], ['Di rumah', '30 menit', 'Enam soal latihan campuran bagian B.'], ['Di kelas', '10 menit', 'Bahas soal yang paling banyak salah pada pertemuan berikutnya. Terbitkan T4.']],
    miskonsepsi: [['M selalu dihitung dengan rumus yang sama.', 'Ada empat: cermin dan lensa, lup, mikroskop, teleskop. Lihat alatnya dulu.'], ['Huruf n selalu berarti banyak getaran.', 'Di bab ini n juga dipakai untuk indeks bias dan banyak bayangan. Baca keterangannya.'], ['Kalau satu rumus tidak cukup berarti soalnya salah.', 'Cari besaran yang kurang dengan rumus lain, misalnya f dari T.']],
    tanya: [['Rumus mana yang wajib hafal?', 'v = λ × f, 1 / f = 1 / s + 1 / s′, dan P = 100 / f. Yang lain bisa ditelusuri dari kata kuncinya.'], ['Bagian mana yang masuk UTS?', 'Getaran sampai sifat cahaya, pertemuan 1 sampai 4. Cermin, lensa, dan alat optik masuk ulangan bab.'], ['Bolehkah membawa peta rumus saat latihan?', 'Boleh saat latihan pertama. Pada latihan kedua, tutup petanya.']],
    atas: 'Buat satu soal sendiri yang memerlukan dua rumus, lengkap dengan pembahasannya, lalu tukar dengan teman.', bawah: 'Kerjakan soal satu rumus dulu. Tandai kata kuncinya dengan stabilo.'
  }
];
export default { id: 'ipa8-5', bekal, paket };
